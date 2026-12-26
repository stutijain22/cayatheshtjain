/**
 * Shared helpers for the subscription functions (subscribe, subscription, admin-notify, notify-worker).
 * Lives outside netlify/functions/ so Netlify does not treat it as a function; esbuild bundles it into each one.
 *
 * Environment variables (Netlify > Project configuration > Environment variables):
 *   FIREBASE_SERVICE_ACCOUNT  service account JSON (already set)
 *   SMTP_USER / SMTP_PASS     support@cayatheshtjain.com and its password (already set)
 *   SMTP_HOST / SMTP_PORT     optional, default smtp.hostinger.com / 465
 *   SITE_URL                  optional, default https://cayatheshtjain.com
 *   ALLOWED_ORIGINS           optional, extra comma-separated site origins
 */
import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { initializeApp, cert, getApps } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

export const SITE = (process.env.SITE_URL || 'https://cayatheshtjain.com').replace(/\/$/, '');
// Where these functions are served (the worker also reads blog-feed.json from here).
export const API_BASE = (process.env.URL || 'https://cayatheshtjain.netlify.app').replace(/\/$/, '');

export const TOPICS = ['blog', 'courses'];
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ORIGINS = new Set([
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

export function db() {
    if (!getApps().length) {
        initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
    }
    return getFirestore();
}

/** Subscriber documents are keyed by a hash of the email, so the email never appears in a URL or document id. */
export const emailKey = (email) => crypto.createHash('sha256').update(email).digest('hex');
export const newToken = () => crypto.randomBytes(24).toString('hex');

export function cors(req, methods = 'POST, OPTIONS') {
    const origin = req.headers.get('origin') || '';
    const headers = {
        'Access-Control-Allow-Origin': ORIGINS.has(origin) ? origin : 'https://cayatheshtjain.com',
        'Access-Control-Allow-Methods': methods,
        'Access-Control-Allow-Headers': 'Content-Type',
        Vary: 'Origin',
    };
    return {
        origin,
        headers,
        allowed: ORIGINS.has(origin),
        reply: (status, body) => Response.json(body, { status, headers }),
    };
}

export const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const smtpReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);

let transport;
export function mailer() {
    if (!transport) {
        const port = Number(process.env.SMTP_PORT || 465);
        transport = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.hostinger.com',
            port,
            secure: port === 465,
            pool: true,
            maxConnections: 1,
            auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        });
    }
    return transport;
}

export const unsubscribeUrl = (token) => `${SITE}/subscription?action=unsubscribe&token=${token}`;

/**
 * Sends one email written like a personal note (plain look, no banner or big button), which Gmail is far more likely
 * to put in Primary than a designed newsletter.
 *   heading      optional first line in bold (e.g. an article title)
 *   paragraphs   the body, one string per paragraph
 *   button       { label, url } shown as a normal text link
 *   unsubToken   adds the unsubscribe line at the bottom
 * The "List-Unsubscribe" header is left out on purpose: it marks a mail as a newsletter. Gmail only demands it from
 * senders of 5,000+ emails a day; add it back (see git history) if the list ever gets that big.
 */
export async function sendMail({ to, subject, heading, paragraphs = [], button, unsubToken, footerNote, greeting = 'Hi,' }) {
    const P = 'margin:0 0 14px;';
    const html = `<!DOCTYPE html>
<html><body style="margin:0;padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222222;">
<div style="max-width:560px;">
${greeting ? `<p style="${P}">${escapeHtml(greeting)}</p>` : ''}
${heading ? `<p style="${P}"><strong>${escapeHtml(heading)}</strong></p>` : ''}
${paragraphs.map((p) => `<p style="${P}">${escapeHtml(p)}</p>`).join('\n')}
${button ? `<p style="${P}"><a href="${escapeHtml(button.url)}" style="color:#1a5f7a;">${escapeHtml(button.label)}</a></p>` : ''}
${footerNote ? `<p style="${P}">${escapeHtml(footerNote)}</p>` : ''}
<p style="margin:18px 0 0;">Yathesht<br><span style="color:#666666;">CA Yathesht Jain &middot; SEBI Registered Research Analyst</span></p>
<p style="margin:26px 0 0;font-size:12px;line-height:1.5;color:#888888;">
For education only, not investment advice.${unsubToken ? `<br>Don't want these emails? <a href="${escapeHtml(unsubscribeUrl(unsubToken))}" style="color:#888888;">Unsubscribe</a>` : ''}
</p>
</div>
</body></html>`;

    const text = [
        greeting || '',
        heading || '',
        ...paragraphs,
        button ? `${button.label}: ${button.url}` : '',
        footerNote || '',
        'Yathesht\nCA Yathesht Jain, SEBI Registered Research Analyst',
        'For education only, not investment advice.',
        unsubToken ? `Unsubscribe: ${unsubscribeUrl(unsubToken)}` : '',
    ].filter(Boolean).join('\n\n');

    return mailer().sendMail({
        from: `"Yathesht Jain" <${process.env.SMTP_USER}>`,
        to,
        subject,
        text,
        html,
    });
}
