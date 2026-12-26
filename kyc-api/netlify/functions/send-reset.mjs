/**
 * Password reset email (Netlify Function, free plan).
 *
 * Firebase's free Spark plan does not allow changing the email action URL (EMAIL_TEMPLATE_UPDATE_NOT_ALLOWED),
 * so Firebase's own email would link to its default page. Instead this function:
 *   1. asks Firebase (Admin SDK) for a password reset code for the email,
 *   2. builds a link to the website's own page: https://cayatheshtjain.com/reset-password?mode=resetPassword&oobCode=...
 *   3. emails it from support@cayatheshtjain.com through Hostinger's mail server.
 * The website's /reset-password page then checks the code and saves the new password with Firebase as before.
 *
 * Browser -> POST /api/send-reset  { email }
 * Always answers { ok: true } (even for unknown emails), so it cannot be used to find out who has an account.
 *
 * Environment variables (Netlify > Project configuration > Environment variables):
 *   FIREBASE_SERVICE_ACCOUNT  (already set for the PAN API)
 *   SMTP_USER                 support@cayatheshtjain.com
 *   SMTP_PASS                 that mailbox's password (Hostinger > Emails)
 *   SMTP_HOST / SMTP_PORT     optional, default smtp.hostinger.com / 465
 *   SITE_URL                  optional, default https://cayatheshtjain.com
 */
import crypto from 'node:crypto';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { sendMail } from '../../lib/common.mjs';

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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOLDOWN_MS = 60 * 1000; // at most one reset email per address per minute

function firebase() {
    if (!getApps().length) {
        initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    }
    return { auth: getAuth(), db: getFirestore() };
}

export default async (req) => {
    const origin = req.headers.get('origin') || '';
    const cors = {
        'Access-Control-Allow-Origin': ORIGINS.has(origin) ? origin : 'https://cayatheshtjain.com',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        Vary: 'Origin',
    };
    const reply = (status, body) => Response.json(body, { status, headers: cors });

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST') return reply(405, { error: 'Method not allowed' });
    if (!ORIGINS.has(origin)) return reply(403, { error: 'Origin not allowed' });

    const { email: raw } = await req.json().catch(() => ({}));
    const email = typeof raw === 'string' ? raw.trim().toLowerCase().slice(0, 200) : '';
    if (!EMAIL_REGEX.test(email)) return reply(400, { error: 'Please enter a valid email address.' });

    const { auth, db } = firebase();

    // Cooldown per address (stops someone flooding an inbox). Keyed by a hash, not the email itself.
    const key = crypto.createHash('sha256').update(email).digest('hex');
    const ref = db.collection('password_reset_requests').doc(key);
    const last = (await ref.get()).data()?.lastSentAt?.toMillis?.() || 0;
    if (Date.now() - last < COOLDOWN_MS) return reply(200, { ok: true });

    // Unknown email: answer exactly as for a real one (Firebase reports it only as a vague internal error).
    try {
        await auth.getUserByEmail(email);
    } catch (err) {
        if (err?.code === 'auth/user-not-found') return reply(200, { ok: true });
        console.error('getUserByEmail failed:', err?.code, err?.message);
        return reply(503, { error: 'Could not send the reset email right now. Please try again later.', reason: `firebase: ${err?.code || ''} ${err?.message || ''}` });
    }

    let oobCode;
    try {
        const firebaseLink = await auth.generatePasswordResetLink(email);
        oobCode = new URL(firebaseLink).searchParams.get('oobCode');
    } catch (err) {
        // No account for this email (or it signs in with Google only): say nothing, answer the same way.
        if (err?.code === 'auth/user-not-found' || err?.code === 'auth/email-not-found') return reply(200, { ok: true });
        console.error('generatePasswordResetLink failed:', err?.code, err?.message);
        return reply(503, { error: 'Could not send the reset email right now. Please try again later.', reason: `firebase: ${err?.code || ''} ${err?.message || ''}` });
    }

    const site = (process.env.SITE_URL || 'https://cayatheshtjain.com').replace(/\/$/, '');
    const link = `${site}/reset-password?mode=resetPassword&oobCode=${encodeURIComponent(oobCode)}`;

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.error('SMTP_USER / SMTP_PASS not set');
        return reply(503, { error: 'Could not send the reset email right now. Please try again later.', reason: 'SMTP_USER / SMTP_PASS are not set in Netlify (or not deployed yet)' });
    }

    try {
        await sendMail({
            to: email,
            subject: 'Reset your password',
            paragraphs: [
                `Someone (hopefully you) asked to reset the password for ${email} on cayatheshtjain.com.`,
                'To choose a new password, open this link:',
            ],
            button: { label: link, url: link },
            footerNote: "The link works once and expires in about an hour. If you didn't ask for this, you can ignore this email; your password stays the same.",
        });
    } catch (err) {
        console.error('Reset email send failed:', err?.code, err?.message);
        return reply(503, { error: 'Could not send the reset email right now. Please try again later.', reason: `smtp: ${err?.code || ''} ${err?.message || ''}` });
    }

    await ref.set({ lastSentAt: FieldValue.serverTimestamp() });
    return reply(200, { ok: true });
};

export const config = { path: '/api/send-reset' };
