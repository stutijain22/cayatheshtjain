/**
 * Update-email worker (Netlify Scheduled Function, free plan). Runs every hour.
 *
 * 1. New blog posts: reads blog-feed.json (written by scripts/prerender.mjs at build time) from SITE_URL and from this
 *    Netlify site. Any post id it has
 *    not seen before becomes a job "blog-<id>" for blog subscribers. The very first run only records the posts that
 *    already exist, so subscribers never get a burst of emails about old articles.
 * 2. Jobs: sends the next batch of every pending job in notify_jobs (blog posts above, or admin-notify.mjs jobs) to
 *    confirmed subscribers of that topic, a few at a time, so it stays inside Netlify's 30-second limit and Hostinger's
 *    sending limits. Progress is saved after each run; a big list simply finishes over several hours.
 *
 * Optional environment variables:
 *   NOTIFY_BATCH   emails per job per run (default 40)
 */
import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import { db, sendMail, smtpReady, SITE, API_BASE } from '../../lib/common.mjs';

const BATCH = Math.max(1, Number(process.env.NOTIFY_BATCH || 40));
const TIME_BUDGET_MS = 22 * 1000; // leave room before the 30 s limit
const PAGE = 100;

async function readFeed(base) {
    try {
        const res = await fetch(`${base}/blog-feed.json?t=${Date.now()}`, { headers: { 'cache-control': 'no-cache' } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const posts = (await res.json()).posts;
        if (!Array.isArray(posts)) throw new Error('no posts array');
        return posts;
    } catch (err) {
        console.error(`Could not read ${base}/blog-feed.json:`, err.message);
        return [];
    }
}

async function detectNewPosts(store) {
    // The site may be deployed to Firebase (SITE_URL) or Netlify (this project): read both, merge by id.
    const bases = [...new Set([SITE, API_BASE])];
    const byId = new Map();
    for (const list of await Promise.all(bases.map(readFeed))) {
        for (const p of list) if (p?.id && p?.title && !byId.has(p.id)) byId.set(p.id, p);
    }
    const posts = [...byId.values()];
    if (!posts.length) return;

    const stateRef = store.collection('notify_state').doc('blog');
    const state = (await stateRef.get()).data();
    const ids = posts.map((p) => p.id);

    if (!state) {
        await stateRef.set({ knownIds: ids, updatedAt: FieldValue.serverTimestamp() });
        console.log(`Baseline: recorded ${ids.length} existing posts, no emails sent.`);
        return;
    }

    const known = new Set(state.knownIds || []);
    const fresh = posts.filter((p) => !known.has(p.id));
    for (const p of fresh) {
        const link = p.url || `${SITE}/blog/${p.id}`; // external articles keep their own link
        try {
            await store.collection('notify_jobs').doc(`blog-${p.id}`).create({
                topic: 'blog',
                subject: p.title,
                heading: null,
                paragraphs: [
                    `I just published a new article: "${p.title}".`,
                    ...(p.excerpt ? [p.excerpt] : []),
                    'You can read it here:',
                ],
                button: { label: link, url: link },
                status: 'pending',
                cursor: null,
                sent: 0,
                failed: 0,
                source: 'blog-auto',
                createdAt: FieldValue.serverTimestamp(),
            });
            console.log(`Queued emails for new post ${p.id}`);
        } catch (err) {
            if (err?.code !== 6) throw err; // 6 = ALREADY_EXISTS: queued on an earlier run
        }
    }
    if (fresh.length) {
        await stateRef.update({ knownIds: FieldValue.arrayUnion(...fresh.map((p) => p.id)), updatedAt: FieldValue.serverTimestamp() });
    }
}

// Temporary SMTP trouble (rate limit, login, connection): stop this run and retry the same person next hour.
const isTemporary = (err) =>
    ['EAUTH', 'ECONNECTION', 'ETIMEDOUT', 'ESOCKET'].includes(err?.code) || (err?.responseCode >= 400 && err?.responseCode < 500);

async function runJob(store, jobRef, job, deadline) {
    let cursor = job.cursor || null;
    let sent = 0;
    let failed = 0;
    let done = false;
    let stopped = false;

    outer: while (sent < BATCH && Date.now() < deadline) {
        let q = store.collection('subscribers').where('status', '==', 'active').orderBy(FieldPath.documentId()).limit(PAGE);
        if (cursor) q = q.startAfter(cursor);
        const page = await q.get();

        for (const d of page.docs) {
            if (sent >= BATCH || Date.now() >= deadline) break outer;
            const s = d.data();
            if (s.topics?.[job.topic]) {
                try {
                    await sendMail({
                        to: s.email,
                        subject: job.subject,
                        heading: job.heading || undefined,
                        paragraphs: job.paragraphs || [],
                        button: job.button || undefined,
                        unsubToken: s.token,
                    });
                    sent += 1;
                } catch (err) {
                    console.error(`Send failed (${job.topic}):`, err?.code, err?.responseCode, err?.message);
                    if (isTemporary(err)) { stopped = true; break outer; }
                    failed += 1; // permanent failure for this address: skip it
                }
            }
            cursor = d.id;
        }
        if (page.size < PAGE) { done = true; break; }
    }

    await jobRef.update({
        cursor,
        sent: FieldValue.increment(sent),
        failed: FieldValue.increment(failed),
        status: done && !stopped ? 'done' : 'pending',
        ...(done && !stopped ? { finishedAt: FieldValue.serverTimestamp() } : {}),
        lastRunAt: FieldValue.serverTimestamp(),
    });
    console.log(`Job ${jobRef.id}: sent ${sent}, failed ${failed}, ${done && !stopped ? 'finished' : 'continues next run'}`);
    return !stopped;
}

export default async () => {
    const deadline = Date.now() + TIME_BUDGET_MS;
    const store = db();

    await detectNewPosts(store);

    if (!smtpReady()) {
        console.error('SMTP_USER / SMTP_PASS not set: no emails sent.');
        return;
    }

    const pending = await store.collection('notify_jobs').where('status', '==', 'pending').get();
    const jobs = pending.docs.sort((a, b) => (a.data().createdAt?.toMillis?.() || 0) - (b.data().createdAt?.toMillis?.() || 0));
    for (const j of jobs) {
        if (Date.now() >= deadline) break;
        const ok = await runJob(store, j.ref, j.data(), deadline);
        if (!ok) break; // mail server refused: try everything again next hour
    }
};

export const config = { schedule: '@hourly' };
