import React from 'react';
import { PlansPromo, JourneyPromo } from './PromoBanners';
import { Risk, Figure, Quote } from './ArticleParts';
import { Ico } from './articleIcons';

/* ---------- 1. Hero banner ---------- */
const CLASSES = [
    { name: 'Fixed income', tag: 'Steady interest', icon: Ico.coins, risk: 1 },
    { name: 'Gold and silver', tag: 'Crisis shield', icon: Ico.bar, risk: 2, gold: true },
    { name: 'Real estate', tag: 'Rent and value', icon: Ico.house, risk: 3 },
    { name: 'Equity', tag: 'Long-term growth', icon: Ico.trend, risk: 4 },
];

export const AssetClassesBanner = () => (
    <div className="ba-banner">
        <span className="ba-orb" aria-hidden="true" />
        <span className="ba-kicker">The four asset classes</span>
        <h3 className="ba-banner-title">Every rupee needs a job.</h3>
        <p className="ba-banner-sub">Here are the four it can take on, from calm to bold.</p>
        <div className="ba-classes">
            {CLASSES.map((c) => (
                <div key={c.name} className={`ba-class ${c.gold ? 'is-gold' : ''}`}>
                    <span className="ba-class-icon">{c.icon}</span>
                    <strong>{c.name}</strong>
                    <span className="ba-class-tag">{c.tag}</span>
                    <span className="ba-risk-label">Risk</span>
                    <Risk level={c.risk} />
                </div>
            ))}
        </div>
        <div className="ba-banner-foot">
            <span className="ba-sign">CA Yathesht Jain</span>
            <span>Know the role before you pick the asset</span>
        </div>
    </div>
);

/* ---------- 2. Risk vs return map ---------- */
const RiskReturnMap = () => {
    const pts = [
        { x: 120, y: 222, name: 'Fixed income', sub: '6–8% · steady' },
        { x: 290, y: 168, name: 'Gold and silver', sub: '~8% · crisis hedge', gold: true },
        { x: 440, y: 112, name: 'Real estate', sub: '2–3% rent + growth' },
        { x: 600, y: 52, name: 'Equity', sub: '~12%+ · bumpy ride', big: true },
    ];
    return (
        <div className="ba-card">
            <span className="ba-kicker">Risk vs return</span>
            <h3 className="ba-card-title">Higher returns come with a bumpier ride.</h3>
            <svg className="ba-svg" viewBox="0 0 700 290" role="img" aria-label="Risk versus return: fixed income lowest, then gold and silver, real estate, and equity highest">
                <defs>
                    <radialGradient id="baGlow"><stop offset="0" stopColor="#52ab98" stopOpacity="0.35" /><stop offset="1" stopColor="#52ab98" stopOpacity="0" /></radialGradient>
                    <marker id="baArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#9db4bc" /></marker>
                </defs>
                <line x1="40" y1="260" x2="680" y2="260" stroke="#9db4bc" markerEnd="url(#baArrow)" />
                <line x1="40" y1="260" x2="40" y2="14" stroke="#9db4bc" markerEnd="url(#baArrow)" />
                <text x="52" y="22" className="ba-axis">MORE RETURN</text>
                <text x="676" y="280" textAnchor="end" className="ba-axis">MORE RISK</text>
                <path d="M120 222 C 250 190, 420 130, 600 52" fill="none" stroke="#52ab98" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.6" />
                {pts.map((p) => (
                    <g key={p.name}>
                        {p.big && <circle cx={p.x} cy={p.y} r="38" fill="url(#baGlow)" />}
                        <circle cx={p.x} cy={p.y} r={p.big ? 8 : 6.5} fill={p.big ? '#2b6777' : '#fff'} stroke={p.gold ? '#c9a24d' : '#2b6777'} strokeWidth="2" />
                        <text x={p.big ? p.x - 16 : p.x + 14} y={p.y - 2} textAnchor={p.big ? 'end' : 'start'} className="ba-pt">{p.name}</text>
                        <text x={p.big ? p.x - 16 : p.x + 14} y={p.y + 16} textAnchor={p.big ? 'end' : 'start'} className={`ba-pt-sub ${p.gold ? 'gold' : ''}`}>{p.sub.toUpperCase()}</text>
                    </g>
                ))}
            </svg>
            <p className="ba-note">Indicative long-run ranges, not guarantees.</p>
        </div>
    );
};

/* ---------- 3. How fixed income works ---------- */
const FixedIncomeFlow = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">How fixed income works</span>
        <h3 className="ba-card-title">You lend. They pay you for it, then pay you back.</h3>
        <div className="ba-flow">
            <div className="ba-flow-box"><strong>You</strong><span>The lender</span></div>
            <div className="ba-flow-arrows">
                <div className="ba-arrow right"><span>1 · You lend ₹1,00,000</span></div>
                <div className="ba-arrow left"><span>2 · Interest, on schedule</span></div>
                <div className="ba-arrow left"><span>3 · ₹1,00,000 back at maturity</span></div>
            </div>
            <div className="ba-flow-box"><strong>The borrower</strong><span>Bank · Govt · Company</span></div>
        </div>
    </div>
);

/* ---------- 4. Lender vs owner ---------- */
const LenderVsOwner = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Lender vs owner</span>
        <h3 className="ba-card-title">Lenders get promises. Owners get growth.</h3>
        <div className="ba-cols two">
            {[
                { icon: Ico.coins, name: 'The lender', tag: 'FDs and bonds', pts: ['Interest fixed and known upfront', 'Capital returned at maturity', 'Upside capped at the agreed rate'] },
                { icon: Ico.trend, name: 'The owner', tag: 'Shares', pts: ['No guarantee on capital', 'A share of profits and growth', 'Upside uncapped over time'] },
            ].map((c) => (
                <div key={c.name} className="ba-col">
                    <div className="ba-col-head"><span className="ba-col-icon">{c.icon}</span><div><strong>{c.name}</strong><span>{c.tag}</span></div></div>
                    <ul>{c.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
            ))}
        </div>
    </div>
);

/* ---------- 5. Owning gold ---------- */
const OwningGold = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Owning gold</span>
        <h3 className="ba-card-title">Three ways in. One clear favourite.</h3>
        <div className="ba-cols three">
            {[
                { icon: Ico.bar, name: 'Gold ETFs', tag: 'The clean choice', text: 'Low cost and held in demat. Easy to buy and sell.', best: true },
                { icon: Ico.ring, name: 'Jewellery', tag: 'Making charges + GST', text: 'Personal and meaningful, but costly as an investment.' },
                { icon: Ico.doc, name: 'Gold bonds', tag: 'No new issues since 2024', text: 'Existing SGBs still trade on the exchange.' },
            ].map((c) => (
                <div key={c.name} className={`ba-col ${c.best ? 'is-gold' : ''}`}>
                    <div className="ba-col-head"><span className="ba-col-icon">{c.icon}</span><div><strong>{c.name}</strong><span>{c.tag}</span></div></div>
                    <p>{c.text}</p>
                </div>
            ))}
        </div>
    </div>
);

/* ---------- 6. The 20-year test (computed, not drawn by hand) ---------- */
const SIP = 25000;
const MONTHS = 240;
const fv = (rate, m) => {
    const i = Math.pow(1 + rate, 1 / 12) - 1;
    return SIP * ((Math.pow(1 + i, m) - 1) / i) * (1 + i);
};
const crore = (v) => `₹${(v / 1e7).toFixed(2)} Cr`;

const TwentyYearChart = () => {
    const W = 700, H = 320, L = 56, R = 470, T = 16, B = 272, MAX = 4e7;
    const x = (m) => L + (m / MONTHS) * (R - L);
    const y = (v) => B - (v / MAX) * (B - T);
    const path = (fn) => Array.from({ length: 41 }, (_, k) => {
        const m = k * 6;
        return `${k ? 'L' : 'M'}${x(m).toFixed(1)},${y(fn(m)).toFixed(1)}`;
    }).join(' ');
    const series = [
        { label: 'Equity @15%', rate: 0.15, color: '#7fcab8', width: 2.5, dy: 0 },
        { label: 'Equity @12%', rate: 0.12, color: '#2b6777', width: 4, bold: true, dy: 0 },
        { label: 'Gold @8%', rate: 0.08, color: '#c9a24d', width: 2.5, dy: -7 },
        { label: 'Fixed income @7%', rate: 0.07, color: '#94a3b8', width: 2.5, dy: 9 },
    ];
    return (
        <div className="ba-card">
            <span className="ba-kicker">The 20-year test</span>
            <h3 className="ba-card-title">Equity at 12% ends about ₹1 crore ahead of fixed income.</h3>
            <p className="ba-card-sub">₹25,000 a month for 20 years, ₹60 lakh of your own money</p>
            <svg className="ba-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Growth of ₹25,000 a month over 20 years at different returns">
                {[0, 1, 2, 3, 4].map((c) => (
                    <g key={c}>
                        <line x1={L} x2={R} y1={y(c * 1e7)} y2={y(c * 1e7)} stroke="#e2eaee" />
                        <text x={L - 10} y={y(c * 1e7) + 4} textAnchor="end" className="ba-axis">₹{c} Cr</text>
                    </g>
                ))}
                {[0, 5, 10, 15, 20].map((yr) => (
                    <text key={yr} x={x(yr * 12)} y={B + 26} textAnchor="middle" className="ba-axis">YEAR {yr}</text>
                ))}
                <path d={`M${x(0)},${y(0)} L${x(MONTHS)},${y(SIP * MONTHS)}`} stroke="#94a3b8" strokeDasharray="5 5" strokeWidth="1.5" />
                <text x={x(MONTHS) + 14} y={y(SIP * MONTHS) + 4} className="ba-lbl muted">Your money in · ₹60 lakh</text>
                {series.map((s) => {
                    const end = fv(s.rate, MONTHS);
                    return (
                        <g key={s.label}>
                            <path className="ba-line" d={path((m) => (m === 0 ? 0 : fv(s.rate, m)))} pathLength="1" fill="none" stroke={s.color} strokeWidth={s.width} strokeLinecap="round" />
                            <circle cx={x(MONTHS)} cy={y(end)} r="5" fill={s.color} />
                            <text x={x(MONTHS) + 14} y={y(end) + 4 + s.dy} className={`ba-lbl ${s.bold ? 'bold' : ''}`}>{s.label} · {crore(end)}</text>
                        </g>
                    );
                })}
            </svg>
            <p className="ba-note">Illustrative monthly SIP, compounded monthly · assumed annual returns, not promises.</p>
        </div>
    );
};

/* ---------- 7. Asset allocation ---------- */
const Allocation = () => (
    <div className="ba-card">
        <span className="ba-kicker">Asset allocation</span>
        <h3 className="ba-card-title">Your mix should mature as you do.</h3>
        <div className="ba-alloc">
            {[
                { who: 'Young professional', mix: [['eq', 60, 'Equity 60%'], ['fi', 20, '20%'], ['au', 20, '20%']] },
                { who: 'Retiree', mix: [['eq', 10, '10%'], ['fi', 80, 'Fixed income 80%'], ['au', 10, '10%']] },
            ].map((r) => (
                <div key={r.who} className="ba-alloc-row">
                    <span className="ba-alloc-who">{r.who}</span>
                    <div className="ba-alloc-bar">
                        {r.mix.map(([k, w, t]) => <span key={k} className={`seg ${k}`} style={{ flexBasis: `${w}%` }}>{t}</span>)}
                    </div>
                </div>
            ))}
            <div className="ba-legend">
                <span><i className="eq" />Equity</span><span><i className="fi" />Fixed income</span><span><i className="au" />Gold and silver</span>
            </div>
        </div>
    </div>
);

/* ---------- Article ---------- */
const AssetClassesArticle = () => (
    <>
        <Figure caption="The four asset classes and the role each plays"><AssetClassesBanner /></Figure>

        <p className="ba-lead">Deciding to invest is the easy part. Deciding <strong>where</strong> is where most people stall.</p>
        <p>
            There's no universal answer, because risk appetite is personal. Some investors sit through a 30% fall
            without blinking; others lose sleep over 3%. The skill is matching your money to the right{' '}
            <strong>asset class</strong>: a family of investments that share a risk-and-reward profile.
        </p>

        <Figure><RiskReturnMap /></Figure>
        <p className="ba-rule-line">One rule runs underneath it all: the higher the potential return, the bumpier the ride.</p>

        <h2><span className="ba-num">1.</span> Fixed income: the steady hand</h2>
        <p>You lend money to a bank, the government or a company. They pay you interest on a fixed schedule and return your capital at maturity.</p>
        <Figure caption="How fixed income works · 3 steps"><FixedIncomeFlow /></Figure>
        <p><strong>Where to find it:</strong> bank FDs, G-Secs and T-Bills, PSU bonds from issuers like NHAI, GAIL and HUDCO, and corporate bonds and NCDs.</p>
        <p><strong>What it pays today:</strong> about 6.5% on FDs at large banks, up to about 8% at some small finance banks, a little over 7% on the 10-year G-Sec, and 9–10% or more on some corporate bonds.</p>
        <p>That extra yield is a <strong>risk premium</strong>. The government won't default on you. A company might.</p>
        <Quote>Every extra percent of yield is paid for in risk.</Quote>

        <h2><span className="ba-num">2.</span> Equity: the wealth engine</h2>
        <p>Buying equity makes you a part-owner of a listed business. There are no guarantees, and a bad year can take a third off your portfolio.</p>
        <p>
            The reward is a share in the company's growth. Indian equities have compounded at roughly{' '}
            <strong>12% a year</strong> over the last 10–15 years, and the best-run companies at 20% or more.
            Finding them early takes research, discipline and patience.
        </p>
        <Figure caption="Lender vs owner"><LenderVsOwner /></Figure>
        <Quote>Volatility is the entry fee. Wealth is the reward.</Quote>

        <PlansPromo />

        <h2><span className="ba-num">3.</span> Real estate: the heavyweight</h2>
        <p>Plots, homes, shops and offices earn in two ways: rent, which yields only 2–3% a year on homes, and appreciation, which is real but uneven from one locality to the next.</p>
        <p>The trade-offs are practical: a large ticket size, slow legal checks, assets that are hard to sell, and no reliable index to measure returns.</p>
        <Quote>Land is solid. Getting your money back out of it isn't.</Quote>

        <h2><span className="ba-num">4.</span> Gold and silver: the safety net</h2>
        <p>Precious metals pay no interest, yet they hold their value when currencies wobble and markets panic. Gold has compounded at roughly 8% a year over the long run, and much faster in the recent rally.</p>
        <Figure caption="Three ways to own gold"><OwningGold /></Figure>
        <Quote>Gold won't make you rich. It'll help you stay rich.</Quote>

        <h2>The 20-year test</h2>
        <p>Say you invest ₹25,000 a month for 20 years. That's ₹60 lakh of your own money. Here's what each asset class could turn it into:</p>
        <Figure><TwentyYearChart /></Figure>
        <p>For the first decade, the lines barely separate. Then compounding takes over. <mark className="ba-mark">Time is what turns a few extra percent into crores.</mark></p>

        <h2>A note on crypto</h2>
        <p>It's left out on purpose. In India, crypto is taxed but still lacks a full regulatory framework. Until that changes, treat it as speculation, not investment.</p>
        <Quote>No regulator means no safety net.</Quote>

        <h2>Don't pick one. Blend them.</h2>
        <p>The strongest portfolios combine asset classes. This is <strong>asset allocation</strong>, and it matters more than any single stock you pick. Here's a starting point by life stage:</p>
        <Figure caption="Illustrative starting allocations · 2 investor profiles"><Allocation /></Figure>
        <p>Lean towards growth while you're young, and shift towards stability as the years add up.</p>

        <h2>The last word</h2>
        <ul className="ba-takeaways">
            <li><mark className="ba-mark">Fixed income protects. Equity grows. Gold preserves.</mark></li>
            <li>Risk is the price of return. Pay it deliberately.</li>
            <li>Compounding rewards patience, not brilliance.</li>
            <li>There is no perfect asset, only a balanced portfolio.</li>
            <li>Wealth comes from time in the market, not from timing the market.</li>
        </ul>

        <JourneyPromo />

        <p className="ba-disclaimer">
            This article is for education only and is not investment advice. Rates and returns are indicative as of
            December 2026 and will change.
        </p>
    </>
);

export default AssetClassesArticle;
