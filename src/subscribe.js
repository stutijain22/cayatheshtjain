// Blog / course update emails, handled by the Netlify functions in kyc-api/ (free plan).
// Subscribers are stored in Firestore by the server; the site itself never reads that list.
const API_BASE = (import.meta.env.VITE_API_BASE || 'https://cayatheshtjain.netlify.app').replace(/\/$/, '');

const post = async (path, body) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
        const res = await fetch(`${API_BASE}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
            signal: ctrl.signal,
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            if (data.reason) console.error(`${path}:`, data.reason);
            const err = new Error(data.error || 'Something went wrong. Please try again.');
            err.code = data.code;
            throw err;
        }
        return data;
    } finally {
        clearTimeout(timer);
    }
};

// Emails this browser has already subscribed, per topic, so the same email is never sent to the API twice.
const KEY = 'yj-subscribed';
const readSaved = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
};
const isSaved = (email, topic) => (readSaved()[topic] || []).includes(email);
const save = (email, topic) => {
    try {
        const all = readSaved();
        all[topic] = [...new Set([...(all[topic] || []), email])];
        localStorage.setItem(KEY, JSON.stringify(all));
    } catch { /* storage unavailable: the server still answers "already" */ }
};

/**
 * topic: 'blog' | 'courses'. Subscribes straight away (the server sends a welcome email with an unsubscribe link).
 * Resolves to { status: 'active' } for a new subscription, or { status: 'already' } if this email was already on that
 * list (checked in this browser first, without calling the server, then by the server).
 */
export const subscribeEmail = async (rawEmail, topic) => {
    const email = rawEmail.trim().toLowerCase();
    if (isSaved(email, topic)) return { status: 'already' };
    const data = await post('/api/subscribe', { email, topic });
    save(email, topic);
    return data;
};

/** action: 'confirm' | 'unsubscribe', token from the email link. */
export const updateSubscription = (action, token) => post('/api/subscription', { action, token });
