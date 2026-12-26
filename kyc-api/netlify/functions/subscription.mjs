/**
 * Confirm or cancel a subscription with the token from the email link.
 *
 * Website /subscription page -> POST /api/subscription  { action: 'confirm' | 'unsubscribe', token }
 * Mail apps' one-click unsubscribe (RFC 8058) -> POST /api/subscription?action=unsubscribe&token=...
 * A plain GET (someone opening the header link in a browser) is sent to the website page, which asks the API itself;
 * GET never changes anything, so link scanners that open URLs cannot unsubscribe people.
 */
import { FieldValue } from 'firebase-admin/firestore';
import { cors, db, SITE } from '../../lib/common.mjs';

const ACTIONS = ['confirm', 'unsubscribe'];

export default async (req) => {
    const c = cors(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: c.headers });

    const url = new URL(req.url);
    let action = url.searchParams.get('action');
    let token = url.searchParams.get('token');

    if (req.method === 'GET') {
        const to = new URL(`${SITE}/subscription`);
        if (ACTIONS.includes(action)) to.searchParams.set('action', action);
        if (token) to.searchParams.set('token', token);
        return Response.redirect(to.toString(), 302);
    }
    if (req.method !== 'POST') return c.reply(405, { error: 'Method not allowed' });

    // JSON from the website; mail apps send a form body ("List-Unsubscribe=One-Click") with the token in the URL.
    if ((req.headers.get('content-type') || '').includes('application/json')) {
        const body = await req.json().catch(() => ({}));
        action = body.action || action;
        token = body.token || token;
    }

    if (!ACTIONS.includes(action)) return c.reply(400, { error: 'Unknown action.' });
    if (typeof token !== 'string' || !/^[a-f0-9]{48}$/.test(token)) return c.reply(400, { error: 'This link is invalid.', code: 'invalid' });

    const found = await db().collection('subscribers').where('token', '==', token).limit(1).get();
    if (found.empty) return c.reply(404, { error: 'This link is invalid or has expired.', code: 'invalid' });

    const ref = found.docs[0].ref;
    const doc = found.docs[0].data();

    if (action === 'confirm') {
        if (doc.status === 'unsubscribed') return c.reply(410, { error: 'This link has expired. Please subscribe again.', code: 'expired' });
        if (doc.status !== 'active') {
            await ref.update({ status: 'active', confirmedAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
        }
        return c.reply(200, { ok: true, status: 'active', topics: Object.keys(doc.topics || {}).filter((t) => doc.topics[t]) });
    }

    if (doc.status !== 'unsubscribed') {
        await ref.update({
            status: 'unsubscribed',
            topics: {},
            unsubscribedAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
        });
    }
    return c.reply(200, { ok: true, status: 'unsubscribed' });
};

export const config = { path: '/api/subscription' };
