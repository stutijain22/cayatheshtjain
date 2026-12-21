/**
 * Cashfree Secure ID: PAN Lite (POST /verification/pan-lite).
 * Checks the PAN against Income Tax records and tells us whether the name and DOB we send match.
 * Docs: https://www.cashfree.com/docs/openapi/vrs/vrsv2.yaml (paths "/pan-lite")
 *
 * Config (see functions/index.js):
 *   CASHFREE_ENV            "sandbox" (test keys) or "production" (live keys)
 *   CASHFREE_CLIENT_ID      secret: Secure ID dashboard > Developers > API Keys
 *   CASHFREE_CLIENT_SECRET  secret: same place
 *   CASHFREE_PUBLIC_KEY     secret: Developers > Two-Factor Authentication > Public Key (the .pem file contents).
 *                           Cloud Functions have no fixed IP, so use "Public Key" 2FA, not "IP Whitelist".
 */
const crypto = require('crypto');

const BASE_URL = {
    sandbox: 'https://sandbox.cashfree.com/verification',
    production: 'https://api.cashfree.com/verification',
};

// 2FA signature: RSA-OAEP (SHA-1) of "<clientId>.<unix seconds>" with Cashfree's public key, Base64. Valid 5 minutes.
function makeSignature(clientId, publicKeyPem) {
    const payload = `${clientId}.${Math.floor(Date.now() / 1000)}`;
    return crypto.publicEncrypt(
        { key: publicKeyPem, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha1' },
        Buffer.from(payload)
    ).toString('base64');
}

async function verifyPan({ pan, fullName, dob, config }) {
    const { env, clientId, clientSecret, publicKey } = config || {};
    if (!clientId || !clientSecret) throw new Error('Cashfree keys are not configured.');

    const headers = {
        'Content-Type': 'application/json',
        'x-client-id': clientId,
        'x-client-secret': clientSecret,
        'x-api-version': '2022-09-13',
    };
    if (publicKey) headers['x-cf-signature'] = makeSignature(clientId, publicKey.replace(/\\n/g, '\n'));

    const res = await fetch(`${BASE_URL[env] || BASE_URL.sandbox}/pan-lite`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
            verification_id: `pan_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
            pan,
            name: fullName,
            dob, // YYYY-MM-DD
        }),
        signal: AbortSignal.timeout(20000),
    });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        // e.g. 401 wrong keys, 403 signature/IP, 422 insufficient_balance, 429 rate limit
        throw new Error(`Cashfree ${res.status} ${data.code || ''}: ${data.message || 'request failed'}`);
    }

    return {
        valid: data.status === 'VALID',
        nameMatch: data.name_match === 'Y',
        dobMatch: data.dob_match === 'Y',
        referenceId: data.reference_id ?? null,
    };
}

module.exports = { verifyPan };
