import React from 'react';
import { HomeworkPromo, SignOffPromo } from './PromoBanners';
import { Figure, Quote } from './ArticleParts';
import { Ico } from './articleIcons';

/* ---------- Hero: noisy daily price vs smooth business value ---------- */
const HW = 560, HH = 150;
const value = (x) => HH - 12 - 118 * ((Math.exp(2.1 * (x / HW)) - 1) / (Math.exp(2.1) - 1));
const noise = (x) => {
    const t = x / HW;
    const amp = 7 + 16 * t;
    return amp * (0.75 * Math.sin(x / 14) + 0.45 * Math.sin(x / 5.3 + 1.7) + 0.35 * Math.sin(x / 31 + 0.4));
};
const line = (fn) => Array.from({ length: HW / 4 + 1 }, (_, k) => {
    const x = k * 4;
    return `${k ? 'L' : 'M'}${x},${fn(x).toFixed(1)}`;
}).join(' ');
const VALUE_PATH = line(value);
const PRICE_PATH = line((x) => value(x) + noise(x));

export const FundamentalBanner = () => (
    <div className="ba-banner">
        <span className="ba-orb" aria-hidden="true" />
        <span className="ba-kicker">Fundamental analysis</span>
        <h3 className="ba-banner-title">Price is what you see.<br /><em className="ba-accent">Business is what you own.</em></h3>
        <div className="fa-hero-chart">
            <svg viewBox={`0 0 ${HW + 150} ${HH + 10}`} role="img" aria-label="A noisy daily share price moving around a smoothly rising business value">
                <line x1="0" x2={HW} y1={HH} y2={HH} stroke="rgba(167,195,203,0.25)" />
                <path className="ba-line slow" d={PRICE_PATH} pathLength="1" fill="none" stroke="rgba(227,239,242,0.55)" strokeWidth="1.4" />
                <path className="ba-line" d={VALUE_PATH} pathLength="1" fill="none" stroke="#7fcab8" strokeWidth="4" strokeLinecap="round" />
                <circle cx={HW} cy={value(HW)} r="6" fill="#7fcab8" />
                <text x={HW + 16} y={value(HW) + 5} className="fa-lbl strong">BUSINESS VALUE</text>
                <text x={HW + 16} y={value(HW) + 30} className="fa-lbl">DAILY PRICE</text>
            </svg>
        </div>
        <div className="ba-banner-foot">
            <span className="ba-sign">CA Yathesht Jain</span>
            <span>Separate the noise from the business</span>
        </div>
    </div>
);

/* ---------- The compounding prize (computed) ---------- */
const lakh = (r) => Math.pow(1 + r, 20);
const RATES = [0.10, 0.15, 0.20, 0.25];
const MAXV = lakh(0.25);

const CompoundingPrize = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">The compounding prize</span>
        <h3 className="ba-card-title">₹1 lakh, left alone for 20 years.</h3>
        <p className="ba-card-sub">At 20% a year, money doubles roughly every {(Math.log(2) / Math.log(1.2)).toFixed(1)} years.</p>
        <div className="fa-bars">
            {RATES.map((r) => {
                const v = lakh(r);
                const hi = r === 0.2;
                return (
                    <div key={r} className={`fa-bar-row ${hi ? 'hi' : ''}`}>
                        <span className="fa-rate">{Math.round(r * 100)}% a year</span>
                        <div className="fa-track">
                            <span className="fa-bar" style={{ width: `${(v / MAXV) * 100}%` }} />
                            <span className="fa-val">₹{v.toFixed(1)} lakh</span>
                        </div>
                    </div>
                );
            })}
        </div>
        <p className="ba-note">Illustrative compounding at a constant rate, not a forecast.</p>
    </div>
);

/* ---------- Creators vs destroyers ---------- */
const CreatorsVsDestroyers = () => (
    <div className="ba-card">
        <span className="ba-kicker">Creators vs destroyers</span>
        <h3 className="ba-card-title">The difference leaves clues.</h3>
        <div className="ba-cols two">
            {[
                { icon: Ico.trend, name: 'Wealth creators', tag: 'What to look for', pts: ['Earnings that grow year after year', 'Low debt and healthy cash flows', 'Honest, shareholder-friendly management', 'A durable edge over competitors'] },
                { icon: Ico.trendDown, name: 'Wealth destroyers', tag: 'What to run from', bad: true, pts: ['Debt piling up faster than profits', 'Profits on paper, no cash in hand', 'Governance and auditor red flags', 'Big stories, weak numbers'] },
            ].map((c) => (
                <div key={c.name} className={`ba-col ${c.bad ? 'is-bad' : ''}`}>
                    <div className="ba-col-head"><span className="ba-col-icon">{c.icon}</span><div><strong>{c.name}</strong><span>{c.tag}</span></div></div>
                    <ul>{c.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
            ))}
        </div>
    </div>
);

/* ---------- Article ---------- */
const FundamentalAnalysisArticle = () => (
    <>
        <Figure caption="Price vs business value"><FundamentalBanner /></Figure>

        <p className="ba-lead">Fundamental analysis is the discipline of studying a <strong>business</strong>, not just its share price.</p>
        <p>
            Over a day or a month, a stock's price is mostly noise: headlines, moods, money flows. Over three to
            five years, it tends to follow one thing, which is how well the underlying business performs.
            Fundamental analysis is how you learn to tune out the first and focus on the second.
        </p>

        <h2><span className="ba-num">1.</span> The prize: compounding</h2>
        <p>
            Great businesses don't just grow. They compound. Indian names like Page Industries, Eicher Motors and
            Nestle India have rewarded patient shareholders handsomely over the long run, with the best
            compounding at 20% or more a year for long stretches.
        </p>
        <p>At that pace, the numbers stop looking like returns and start looking like wealth:</p>
        <Figure caption="Illustrative compounding of ₹1 lakh over 20 years"><CompoundingPrize /></Figure>
        <Quote>The rate decides how fast. Time decides how far.</Quote>

        <h2><span className="ba-num">2.</span> The other side of the coin</h2>
        <p>
            For every compounder, there's a company that quietly burns its shareholders' money. Reliance Power
            listed in 2008 amid enormous hype and has spent most of the years since far below its IPO price.
            Sterling Biotech collapsed under a massive bank-fraud case.
        </p>
        <p>Winners are easy to admire in hindsight. The real skill is telling the two apart <em>before</em> your money is committed.</p>
        <Quote>Avoiding one wealth destroyer can matter as much as finding one compounder.</Quote>

        <h2><span className="ba-num">3.</span> The difference leaves clues</h2>
        <p>
            Wealth creators share a handful of traits. So do wealth destroyers. To a trained eye, both show up in
            the numbers and in how management behaves.
        </p>
        <Figure caption="Traits of wealth creators and wealth destroyers"><CreatorsVsDestroyers /></Figure>
        <p>Fundamental analysis is the toolkit for spotting these traits early. Learn to read them, and the charts start to make sense.</p>

        <HomeworkPromo />

        <h2><span className="ba-num">4.</span> What it really gives you: conviction</h2>
        <p>
            When the market panics and your stock falls 20%, the chart won't tell you whether to hold. Your
            understanding of the business will.
        </p>
        <p>
            That conviction is what lets you sit through the noise long enough for compounding to do its work.
            Without it, most investors sell their best companies at exactly the wrong time.
        </p>
        <Quote>Know the business, and the price stops scaring you.</Quote>

        <h2>The last word</h2>
        <ul className="ba-takeaways">
            <li><mark className="ba-mark">Price is what you see. Business is what you own.</mark></li>
            <li>Compounding rewards quality first and patience second.</li>
            <li>Dodging a wealth destroyer is half the game.</li>
            <li>Conviction comes from homework, not headlines.</li>
        </ul>

        <SignOffPromo nextId="where-should-your-money-live" />

        <p className="ba-disclaimer">
            This article is for education only and is not investment advice. Company names are illustrations,
            not recommendations.
        </p>
    </>
);

export default FundamentalAnalysisArticle;
