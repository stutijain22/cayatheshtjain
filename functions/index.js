const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { defineString, defineSecret } = require('firebase-functions/params');
const logger = require('firebase-functions/logger');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const { getProvider } = require('./providers');

initializeApp();
const db = getFirestore();

// Which provider to use: "mock" (default) or a real vendor registered in providers/index.js.
// Set in functions/.env  ->  KYC_PROVIDER=mock
const KYC_PROVIDER = defineString('KYC_PROVIDER', { default: 'mock' });

// Cashfree Secure ID (KYC_PROVIDER=cashfree). CASHFREE_ENV is "sandbox" or "production" (functions/.env).
// Keys are secrets, set once with:
//   firebase functions:secrets:set CASHFREE_CLIENT_ID
//   firebase functions:secrets:set CASHFREE_CLIENT_SECRET
//   firebase functions:secrets:set CASHFREE_PUBLIC_KEY --data-file path/to/public_key.pem
const CASHFREE_ENV = defineString('CASHFREE_ENV', { default: 'sandbox' });
const CASHFREE_CLIENT_ID = defineSecret('CASHFREE_CLIENT_ID');
const CASHFREE_CLIENT_SECRET = defineSecret('CASHFREE_CLIENT_SECRET');
const CASHFREE_PUBLIC_KEY = defineSecret('CASHFREE_PUBLIC_KEY');

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const clean = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Uppercase, letters only, split into words.
const nameTokens = (name) =>
    name.toUpperCase().replace(/[^A-Z ]/g, ' ').split(/\s+/).filter(Boolean);

// Every word the user typed (first + last name) must appear in the name on PAN.
// Allows a middle name on PAN that the user left out, and any word order.
const namesMatch = (typed, onPan) => {
    const panWords = new Set(nameTokens(onPan));
    const typedWords = nameTokens(typed);
    return typedWords.length > 0 && typedWords.every((w) => panWords.has(w));
};

// "RAHUL KUMAR SHARMA" -> "R**** K**** S*****"
const maskName = (name) =>
    nameTokens(name).map((w) => w[0] + '*'.repeat(Math.max(w.length - 1, 1))).join(' ');

// "ABCPR1234B" -> "ABCPR****B"
const maskPan = (pan) => pan.slice(0, 5) + '****' + pan.slice(9);

exports.verifyPan = onCall({
    region: 'asia-south1',
    maxInstances: 10,
    secrets: [CASHFREE_CLIENT_ID, CASHFREE_CLIENT_SECRET, CASHFREE_PUBLIC_KEY],
}, async (request) => {
    const d = request.data || {};
    const input = {
        pan: clean(d.pan, 10).toUpperCase(),
        firstName: clean(d.firstName, 100),
        lastName: clean(d.lastName, 100),
        dob: clean(d.dob, 10),
        email: clean(d.email, 200).toLowerCase(),
        phone: clean(d.phone, 20),
        address: clean(d.address, 500),
        town: clean(d.town, 100),
        postcode: clean(d.postcode, 20),
        state: clean(d.state, 100),
        country: clean(d.country, 100),
    };

    if (!PAN_REGEX.test(input.pan)) {
        throw new HttpsError('invalid-argument', 'Invalid PAN format (e.g., ABCDE1234F).');
    }
    if (!input.firstName || !input.lastName || !input.address || !input.postcode || !input.phone) {
        throw new HttpsError('invalid-argument', 'Please fill in all required fields.');
    }
    if (!EMAIL_REGEX.test(input.email)) {
        throw new HttpsError('invalid-argument', 'Please enter a valid email address.');
    }
    if (!DATE_REGEX.test(input.dob)) {
        throw new HttpsError('invalid-argument', 'Please enter a valid date of birth.');
    }

    const fullName = `${input.firstName} ${input.lastName}`;

    let result;
    try {
        const provider = getProvider(KYC_PROVIDER.value());
        const config = KYC_PROVIDER.value() === 'cashfree' ? {
            env: CASHFREE_ENV.value(),
            clientId: CASHFREE_CLIENT_ID.value(),
            clientSecret: CASHFREE_CLIENT_SECRET.value(),
            publicKey: CASHFREE_PUBLIC_KEY.value(),
        } : undefined;
        result = await provider.verifyPan({ pan: input.pan, fullName, dob: input.dob, config });
    } catch (err) {
        logger.error('PAN provider error', { message: err.message });
        throw new HttpsError('unavailable', 'PAN verification service is unavailable. Please try again later.');
    }

    let status;
    if (!result || !result.valid) {
        status = 'INVALID_PAN';
    } else if (typeof result.nameMatch === 'boolean' ? !result.nameMatch : !namesMatch(fullName, result.nameOnPan || '')) {
        // Providers that return the match themselves (Cashfree PAN Lite) set nameMatch / dobMatch.
        status = 'NAME_MISMATCH';
    } else if (typeof result.dobMatch === 'boolean' ? !result.dobMatch : (result.dob && result.dob !== input.dob)) {
        status = 'DOB_MISMATCH';
    } else {
        status = 'VERIFIED';
    }

    const ref = await db.collection('kyc_submissions').add({
        ...input,
        panMasked: maskPan(input.pan),
        nameOnPan: result?.nameOnPan || null,
        providerRef: result?.referenceId ?? null,
        status,
        provider: KYC_PROVIDER.value(),
        uid: request.auth?.uid || null,
        createdAt: FieldValue.serverTimestamp(),
    });

    logger.info('PAN verification', { id: ref.id, status, pan: maskPan(input.pan) });

    return {
        status,
        kycId: ref.id,
        panMasked: maskPan(input.pan),
        nameOnPanMasked: result?.nameOnPan ? maskName(result.nameOnPan) : null,
    };
});
