/**
 * Send an update to every confirmed subscriber of a topic, e.g. the course launch. Admin only.
 *
 * POST /api/admin-notify
 *   header  x-admin-key: <ADMIN_KEY>
 *   body    { topic: 'courses' | 'blog', subject, heading?, message, link?, linkText?, test?: 'you@example.com' }
 *   heading: optional bold first line. The email reads as a personal note signed "Yathesht".
 *   message: plain text; a blank line starts a new paragraph.
 *   test:    send only to this address, right away, to preview the email (nothing is queued).
 * Without `test`, the email is queued and notify-worker.mjs sends it within the hour, in batches.
 *
 * Environment variable (required, or this endpoint stays off):
 *   ADMIN_KEY   a long random password, at least 24 characters. Keep it secret.
 */
import crypto from 'node:crypto';
import { FieldValue } from 'firebase-admin/firestore';
import { db, sendMail, smtpReady, EMAIL_REGEX, TOPICS } from '../../lib/common.mjs';

const json = (status, body) => Response.json(body, { status });

function keyOk(given) {
    const want = process.env.ADMIN_KEY || '';
    if (want.length < 24 || typeof given !== 'string') return false;
    const a = crypto.createHash('sha256').update(given).digest();
    const b = crypto.createHash('sha256').update(want).digest();
    return crypto.timingSafeEqual(a, b);
}

export default async (req) => {
    if (req.method !== 'POST') return json(405, { error: 'Method not allowed' });
    if (!keyOk(req.headers.get('x-admin-key'))) return json(401, { error: 'Not allowed' });

    const b = await req.json().catch(() => ({}));
    const topic = TOPICS.includes(b.topic) ? b.topic : null;
    const subject = typeof b.subject === 'string' ? b.subject.trim().slice(0, 200) : '';
    const message = typeof b.message === 'string' ? b.message.trim().slice(0, 5000) : '';
    if (!topic) return json(400, { error: `topic must be one of: ${TOPICS.join(', ')}` });
    if (!subject || !message) return json(400, { error: 'subject and message are required' });

    let button;
    if (b.link) {
        try {
            const u = new URL(b.link);
            if (u.protocol !== 'https:') throw new Error();
            button = { label: (b.linkText || 'Open').toString().slice(0, 60), url: u.toString() };
        } catch {
            return json(400, { error: 'link must be a full https:// URL' });
        }
    }

    const job = {
        topic,
        subject,
        heading: b.heading ? String(b.heading).slice(0, 200) : null,
        paragraphs: message.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean),
        button: button || null,
    };

    if (b.test) {
        const to = String(b.test).trim().toLowerCase();
        if (!EMAIL_REGEX.test(to)) return json(400, { error: 'test must be an email address' });
        if (!smtpReady()) return json(503, { error: 'SMTP_USER / SMTP_PASS not set' });
        await sendMail({ to, ...job, heading: job.heading || undefined, button: job.button || undefined, subject: `[TEST] ${subject}` });
        return json(200, { ok: true, test: true, sentTo: to });
    }

    const ref = await db().collection('notify_jobs').add({
        ...job,
        status: 'pending',
        cursor: null,
        sent: 0,
        failed: 0,
        source: 'admin',
        createdAt: FieldValue.serverTimestamp(),
    });
    return json(200, { ok: true, queued: ref.id, note: 'Emails go out within the hour, in batches.' });
};

export const config = { path: '/api/admin-notify' };
