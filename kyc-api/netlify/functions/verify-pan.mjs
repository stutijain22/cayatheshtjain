/**
 * PAN verification API (Netlify Function, free plan), using Surepass.
 *
 * Browser -> POST /api/verify-pan  (Authorization: Bearer <Firebase ID token>)
 *         -> Surepass PAN API: sends the PAN number, gets back the name (and, on some plans, the DOB) on record
 *         -> compares that with the name / DOB the user typed
 *         -> saves the result in Firestore "kyc_submissions" (with the Admin SDK)
 *
 * Environment variables (Netlify > Project configuration > Environment variables). Never put them in code:
 *   FIREBASE_SERVICE_ACCOUNT  service account JSON (already set)
 *   SUREPASS_TOKEN            the API token from the Surepass dashboard (sent as "Authorization: Bearer ...")
 *   SUREPASS_PAN_URL          optional: the full PAN endpoint from Surepass's docs for your plan.
 *                             Default: https://kyc-api.surepass.app/api/v1/pan/pan-comprehensive
 *                             (their sandbox host is sandbox.surepass.app; check the exact path in your dashboard docs)
 *   ALLOWED_ORIGINS           optional, comma-separated extra site origins allowed to call this API
 * Until SUREPASS_TOKEN is set the API answers 503 "service unavailable" and nothing is charged.
 */
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

const ORIGINS = new Set([
    'https://cayatheshtjain.com',
    'https://www.cayatheshtjain.com',
    'https://cayatheshtjain.in',
    'https://www.cayatheshtjain.in',
    'https://cayatheshtjain-7e64b.web.app',
    'https://cayatheshtjain-7e64b.firebaseapp.com',
    'https://cayatheshtjain.netlify.app',
    'http://localhost:5173',
    ...(process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean),
]);

const SUREPASS_PAN_URL = process.env.SUREPASS_PAN_URL || 'https://kyc-api.surepass.app/api/v1/pan/pan-comprehensive';

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const clean = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const maskPan = (pan) => pan.slice(0, 5) + '****' + pan.slice(9);
const maskName = (name) => name.split(/\s+/).map((w) => (w.length <= 2 ? w : w[0] + '*'.repeat(w.length - 2) + w.slice(-1))).join(' ');

function firebase() {
    if (!getApps().length) {
        initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    }
    return { auth: getAuth(), db: getFirestore() };
}

// Names match when every word the user typed appears in the name on the PAN (order and case ignored),
// so "Rahul Sharma" matches "RAHUL KUMAR SHARMA".
const words = (s) => String(s || '').toUpperCase().replace(/[^A-Z ]/g, ' ').split(/\s+/).filter(Boolean);
function namesMatch(typed, onPan) {
    const pan = new Set(words(onPan));
    const mine = words(typed);
    return mine.length > 0 && mine.every((w) => pan.has(w));
}

// Surepass may return the DOB as YYYY-MM-DD or DD/MM/YYYY (or DD-MM-YYYY). Returns YYYY-MM-DD or null.
function toIsoDate(v) {
    const s = String(v || '').trim();
    if (DATE_REGEX.test(s)) return s;
    const m = s.match(/^(\d{2})[/-](\d{2})[/-](\d{4})$/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
}

async function surepassPan(pan) {
    const token = process.env.SUREPASS_TOKEN;
    if (!token) throw Object.assign(new Error('SUREPASS_TOKEN is not set in Netlify (or not deployed yet)'), { setup: true });

    const res = await fetch(SUREPASS_PAN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id_number: pan }),
        signal: AbortSignal.timeout(20000),
    });
    const data = await res.json().catch(() => ({}));
    // Surepass answers 422 when the PAN does not exist / is invalid; anything else non-2xx is a service problem.
    if (res.status === 422) return { invalid: true, raw: data };
    if (!res.ok || data.success === false) {
        throw new Error(`Surepass ${res.status} ${data.message_code || ''}: ${data.message || 'request failed'}`);
    }
    const d = data.data || {};
    return {
        invalid: false,
        name: d.full_name || d.name || [d.first_name, d.middle_name, d.last_name].filter(Boolean).join(' '),
        dob: toIsoDate(d.dob || d.date_of_birth),
        clientId: d.client_id || null,
    };
}

export default async (req) => {
    const origin = req.headers.get('origin') || '';
    const cors = {
        'Access-Control-Allow-Origin': ORIGINS.has(origin) ? origin : 'https://cayatheshtjain.com',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        Vary: 'Origin',
    };
    const reply = (status, body) => Response.json(body, { status, headers: cors });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST') return reply(405, { error: 'Method not allowed' });
    if (!ORIGINS.has(origin)) return reply(403, { error: 'Origin not allowed' });

    // Only signed-in users of the website can verify a PAN (each check costs money).
    let uid;
    try {
        const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
        ({ uid } = await firebase().auth.verifyIdToken(token));
    } catch {
        return reply(401, { error: 'Please log in again and retry.' });
    }

    const d = await req.json().catch(() => ({}));
    const input = {
        pan: clean(d.pan, 10).toUpperCase(),
        firstName: clean(d.firstName, 100),
        lastName: clean(d.lastName, 100),
        dob: clean(d.dob, 10),
        email: clean(d.email, 200).toLowerCase(),
        phone: clean(d.phone, 20),
    };
    if (!PAN_REGEX.test(input.pan)) return reply(400, { error: 'Invalid PAN format (e.g., ABCDE1234F).' });
    if (!input.firstName || !input.lastName || !input.phone) return reply(400, { error: 'Please fill in all required fields.' });
    if (!EMAIL_REGEX.test(input.email)) return reply(400, { error: 'Please enter a valid email address.' });
    if (!DATE_REGEX.test(input.dob)) return reply(400, { error: 'Please enter a valid date of birth.' });

    let sp;
    try {
        sp = await surepassPan(input.pan);
    } catch (err) {
        console.error('Surepass error:', err.message);
        // `reason` holds only Surepass's status/message (never the token), to make setup problems visible.
        return reply(503, { error: 'PAN verification service is unavailable. Please try again later.', reason: err.message });
    }

    let status;
    if (sp.invalid) status = 'INVALID_PAN';
    else if (!namesMatch(`${input.firstName} ${input.lastName}`, sp.name)) status = 'NAME_MISMATCH';
    else if (sp.dob && sp.dob !== input.dob) status = 'DOB_MISMATCH';
    else status = 'VERIFIED';

    const ref = await firebase().db.collection('kyc_submissions').add({
        ...input,
        panMasked: maskPan(input.pan),
        nameOnPan: sp.name || null,
        dobChecked: Boolean(sp.dob), // false when the plan's response has no DOB: only the name was matched
        status,
        provider: 'surepass',
        providerRef: sp.clientId || null,
        uid,
        createdAt: FieldValue.serverTimestamp(),
    });

    console.log('PAN verification', { id: ref.id, status, pan: maskPan(input.pan) });
    return reply(200, {
        status,
        kycId: ref.id,
        panMasked: maskPan(input.pan),
        nameOnPanMasked: sp.name ? maskName(sp.name) : null,
    });
};

export const config = { path: '/api/verify-pan' };
