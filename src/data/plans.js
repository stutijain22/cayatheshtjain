// Research plans (all billed yearly): single source of truth for the pricing cards, KYC page, checkout, article ads and quiz emails.
export const PLANS = [
    {
        id: 'core',
        name: 'Core',
        price: 15000,
        duration: 'Yearly',
        tagline: 'For equity traders who want research they can understand',
        features: [
            'Swing and positional equity research ideas',
            'Every idea comes with its rationale, entry, stop-loss, target and key risks',
            'Entry and exit updates on every open idea',
            'A market outlook every Sunday: Nifty, Bank Nifty, sectors to watch',
            'Quick breakdowns of RBI policy, the Budget and major results',
            "A monthly review of every idea: what worked, what didn't, and why",
        ],
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 30000,
        duration: 'Yearly',
        tagline: 'For active traders who also trade derivatives',
        includes: 'Everything in Core, plus:',
        features: [
            'F&O research: index and stock options and futures ideas, with the maximum risk stated upfront',
            'Short-term BTST ideas',
            'Option strategy breakdowns: why this strategy, and what can go wrong',
            'A live Q&A session every month',
            'A pre-expiry market view before every monthly expiry',
        ],
    },
    {
        id: 'elite',
        name: 'Elite',
        price: 45000,
        duration: 'Yearly',
        badge: 'Most complete',
        tagline: 'For people who want to trade and build long-term wealth',
        includes: 'Everything in Pro, plus:',
        features: [
            'Long-term investing ideas backed by detailed, CA-grade research reports',
            'A model portfolio, rebalanced every quarter',
            "A breakdown of each portfolio company's quarterly results",
            'A quarterly live strategy session on the market outlook for the next 3 months',
            'Free access to the paid modules of my stock market course, when it launches',
            'Priority replies to your questions',
        ],
    },
];

// GST applied on top of the plan price at checkout.
// Intra-state (client in BUSINESS_STATE): CGST + SGST at half the rate each; otherwise IGST at the full rate.
// SAC: fill in the service accounting code to print it next to the tax lines (leave '' to hide it).
export const GST = {
    enabled: true,
    rate: 0.18,
    businessState: 'Rajasthan',
    sac: '',
};

export const formatINR = (n) =>
    `₹${Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatINRShort = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

export const getPlan = (id) => PLANS.find((p) => p.id === id) || null;

// Remember the chosen plan / billing details for this browser session (survives a refresh).
const KEY = 'yj-checkout';
export const saveCheckout = (data) => {
    try {
        const prev = JSON.parse(sessionStorage.getItem(KEY) || '{}');
        sessionStorage.setItem(KEY, JSON.stringify({ ...prev, ...data }));
    } catch { /* storage unavailable — state still travels via the router */ }
};
export const loadCheckout = () => {
    try { return JSON.parse(sessionStorage.getItem(KEY) || '{}'); } catch { return {}; }
};

export const calcTotals = (price, customerState) => {
    if (!GST.enabled) return { subtotal: price, lines: [], total: price };
    const intra = (customerState || '').trim().toLowerCase() === GST.businessState.toLowerCase();
    const half = Math.round(price * (GST.rate / 2) * 100) / 100;
    const full = Math.round(price * GST.rate * 100) / 100;
    const pct = (r) => `${+(r * 100).toFixed(2)}%`;
    const lines = intra
        ? [{ label: `CGST @ ${pct(GST.rate / 2)}`, amount: half }, { label: `SGST @ ${pct(GST.rate / 2)}`, amount: half }]
        : [{ label: `IGST @ ${pct(GST.rate)}`, amount: full }];
    const tax = lines.reduce((s, l) => s + l.amount, 0);
    return { subtotal: price, lines, total: Math.round((price + tax) * 100) / 100 };
};

export const INDIAN_STATES = [
    'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh',
    'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep',
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
    'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
    'West Bengal',
];
