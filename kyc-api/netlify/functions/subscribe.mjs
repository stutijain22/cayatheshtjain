/**
 * Blog / course update sign-ups (Netlify Function, free plan).
 *
 * Browser -> POST /api/subscribe  { email, topic: 'blog' | 'courses' }
 *   The email is subscribed straight away (single opt-in) and gets a short welcome email with an unsubscribe link,
 *   so anyone whose address was typed in by someone else can leave in one click.
 *   Already subscribed to this topic -> { status: 'already' } (no email); subscribed to the other topic -> topic added.
 *
 * Firestore: subscribers/{sha256(email)} = { email, topics: { blog, courses }, status, token, ... }
 * The website cannot read this collection (firestore.rules denies it); only these functions can.
 */
import { FieldValue } from 'firebase-admin/firestore';
import { cors, db, emailKey, newToken, sendMail, smtpReady, EMAIL_REGEX, TOPICS, SITE } from '../../lib/common.mjs';

const WELCOME_COOLDOWN_MS = 60 * 1000; // at most one welcome email per address per minute

export default async (req) => {
    const c = cors(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: c.headers });
    if (req.method !== 'POST') return c.reply(405, { error: 'Method not allowed' });
    if (!c.allowed) return c.reply(403, { error: 'Origin not allowed' });

    const body = await req.json().catch(() => ({}));
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : '';
    const topic = TOPICS.includes(body.topic) ? body.topic : null;
    if (!EMAIL_REGEX.test(email)) return c.reply(400, { error: 'Please enter a valid email address.' });
    if (!topic) return c.reply(400, { error: 'Unknown subscription.' });

    const ref = db().collection('subscribers').doc(emailKey(email));
    const doc = (await ref.get()).data();

    if (doc?.status === 'active') {
        if (doc.topics?.[topic]) return c.reply(200, { ok: true, status: 'already' });
        // Subscribed to the other list: add this one too, no email.
        await ref.update({ [`topics.${topic}`]: true, updatedAt: FieldValue.serverTimestamp() });
        return c.reply(200, { ok: true, status: 'active' });
    }

    // New (or previously unsubscribed / left pending by the old confirm-first flow): subscribe now.
    const token = doc?.token || newToken();
    const topics = doc?.status === 'pending' ? { ...(doc.topics || {}), [topic]: true } : { [topic]: true };
    const lastMail = Math.max(doc?.lastWelcomeMailAt?.toMillis?.() || 0, doc?.lastConfirmMailAt?.toMillis?.() || 0);
    const sendWelcome = smtpReady() && Date.now() - lastMail >= WELCOME_COOLDOWN_MS;

    await ref.set({
        email,
        topics,
        status: 'active',
        token,
        createdAt: doc?.createdAt || FieldValue.serverTimestamp(),
        subscribedAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
        ...(sendWelcome ? { lastWelcomeMailAt: FieldValue.serverTimestamp() } : {}),
    }, { merge: true });

    // The subscription is saved either way; a failed welcome email only gets logged.
    if (sendWelcome) {
        try {
            await sendMail({
                to: email,
                subject: topic === 'blog' ? 'Thanks for subscribing' : "You're on the course list",
                paragraphs: [
                    topic === 'blog'
                        ? "Thanks for subscribing! I'll email you whenever I publish a new article, and nothing else."
                        : "Thanks for your interest in my courses! I'll email you the moment they go live, and nothing else.",
                    topic === 'blog'
                        ? 'In the meantime, you can read my latest articles here:'
                        : "In the meantime, here's a look at what I'm preparing:",
                ],
                button: topic === 'blog'
                    ? { label: `${SITE.replace('https://', '')}/blog`, url: `${SITE}/blog` }
                    : { label: `${SITE.replace('https://', '')}/courses`, url: `${SITE}/courses` },
                footerNote: "One small request: if this email landed in Promotions, move it to your Primary tab so you don't miss the next one. And if you didn't sign up, just use the unsubscribe link below.",
                unsubToken: token,
            });
        } catch (err) {
            console.error('Welcome email failed:', err?.code, err?.message);
        }
    }

    return c.reply(200, { ok: true, status: 'active' });
};

export const config = { path: '/api/subscribe' };
