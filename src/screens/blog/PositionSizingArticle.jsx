import React from 'react';
import { SizeItPromo } from './PromoBanners';
import { Figure, Quote } from './ArticleParts';

/* ---------- Hero: all-in blows up, sized-right keeps climbing ---------- */
const STEADY = 'M20 150 C60 150 70 120 110 126 S160 100 190 104 S240 74 270 80 S320 56 350 60 S400 36 430 34';
const ALLIN = 'M20 150 C40 160 50 110 62 104 S78 130 92 96 S108 60 118 70 S130 96 140 40 S150 20 156 30 L196 188';

export const PositionBanner = () => (
    <div className="ba-banner ps-banner">
        <span className="ba-orb" aria-hidden="true" />
        <div className="ps-banner-grid">
            <div>
                <span className="ba-kicker">Position sizing</span>
                <h3 className="ba-banner-title">It's not the trade.<br /><em className="ba-accent">It's the size.</em></h3>
                <p className="ba-banner-sub">How much you risk decides how long you last.</p>
            </div>
            <svg className="ps-chart" viewBox="0 0 520 210" role="img" aria-label="An all-in trader spikes then crashes to zero; a trader who sized right keeps climbing">
                <line x1="20" x2="470" y1="188" y2="188" stroke="rgba(167,195,203,0.3)" />
                <text x="10" y="192" textAnchor="end" className="fa-lbl">₹0</text>
                <path className="ba-line" d={ALLIN} pathLength="1" fill="none" stroke="#e8807f" strokeWidth="2.6" strokeLinejoin="round" />
                <path className="ba-line slow" d={STEADY} pathLength="1" fill="none" stroke="#7fcab8" strokeWidth="4" strokeLinecap="round" />
                <circle cx="20" cy="150" r="5" fill="#ffffff" />
                <text x="20" y="172" textAnchor="middle" className="fa-lbl">START</text>
                <path className="ps-x" d="M188 180l16 16M204 180l-16 16" stroke="#e8807f" strokeWidth="3" strokeLinecap="round" />
                <text x="196" y="208" textAnchor="middle" className="fa-lbl bad">ALL IN: BLOWN UP</text>
                <circle cx="430" cy="34" r="6" fill="#7fcab8" />
                <text x="442" y="4" textAnchor="end" className="fa-lbl strong">SIZED RIGHT</text>
                <text x="442" y="20" textAnchor="end" className="fa-lbl">STILL IN THE GAME</text>
            </svg>
        </div>
        <div className="ba-banner-foot">
            <span className="ba-sign">CA Yathesht Jain</span>
            <span>Size right, stay in the game</span>
        </div>
    </div>
);

/* ---------- Rohan vs Aman: 5 losing trades (computed) ---------- */
const START = 100000;
const inr = (v) => `₹${v.toLocaleString('en-IN')}`;
const path = (risk) => {
    const out = [START];
    for (let i = 0; i < 5; i++) out.push(Math.max(0, out[out.length - 1] - risk));
    return out;
};
const PEOPLE = [
    { name: 'Rohan', risk: 25000, quote: '"Go big or go home"', bad: true },
    { name: 'Aman', risk: 2000, quote: '"Slow and steady"' },
];

const RohanVsAman = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Same strategy, same bad luck</span>
        <h3 className="ba-card-title">5 losses in a row. Two very different endings.</h3>
        <p className="ba-card-sub">Both start with ₹1,00,000. Here is what is left after 5 losing trades.</p>
        <div className="ps-people">
            {PEOPLE.map((p) => {
                const steps = path(p.risk);
                const end = steps[steps.length - 1];
                return (
                    <div key={p.name} className={`ps-person ${p.bad ? 'bad' : ''}`}>
                        <div className="ps-who">
                            <span className="ps-avatar">{p.name[0]}</span>
                            <div>
                                <strong>{p.name}</strong>
                                <span>Risks {inr(p.risk)} per trade · {p.quote}</span>
                            </div>
                        </div>
                        <div className="ps-steps" aria-label={`Capital after each loss: ${steps.slice(1).map(inr).join(', ')}`}>
                            {steps.slice(1).map((v, i) => (
                                <span key={i} className={v === 0 ? 'zero' : ''} style={{ '--i': i }}>
                                    <small>Trade {i + 1}</small>{v === 0 ? '₹0' : inr(v)}
                                </span>
                            ))}
                        </div>
                        <div className="ps-bar-row">
                            <div className="ps-track"><span className="ps-fill" style={{ width: `${(end / START) * 100}%` }} /></div>
                            <b>{end === 0 ? 'Game over' : `${inr(end)} left`}</b>
                        </div>
                    </div>
                );
            })}
        </div>
        <p className="ba-note">Illustrative. Risk per trade = what you lose if your stop-loss gets hit.</p>
    </div>
);

/* ---------- The gambler's fallacy ---------- */
const Streak = ({ mark, text, sub }) => (
    <div className="ps-streak">
        <span className="ps-dots">
            {Array.from({ length: 6 }, (_, i) => <i key={i} className={mark === 'L' ? 'l' : 'w'} style={{ '--i': i }}>{mark}</i>)}
            <span className="ps-arrow" aria-hidden="true" />
            <i className="q">?</i>
        </span>
        <span className="ps-streak-text">{text}<small>{sub}</small></span>
    </div>
);

const GamblersFallacy = () => (
    <div className="ba-card">
        <span className="ba-kicker">The gambler's fallacy</span>
        <h3 className="ba-card-title">The market doesn't owe you a win.</h3>
        <Streak mark="L" text={'6 losses in a row: "I\'m due a win, size up!"'} sub="Same odds as trade 1" />
        <Streak mark="W" text={'A hot streak: "It can\'t last, size down!"'} sub="Still the same odds" />
        <p className="ba-note">Each trade is independent. Past results don't change the odds of the next one.</p>
    </div>
);

/* ---------- Recovery maths (computed) ---------- */
const LOSSES = [0.05, 0.1, 0.2, 0.3, 0.5, 0.6, 0.75];
const need = (l) => l / (1 - l);
const fmt = (v) => `+${Number.isInteger(+(v * 100).toFixed(1)) ? (v * 100).toFixed(0) : (v * 100).toFixed(1)}%`;

const RecoveryMath = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Recovery maths</span>
        <h3 className="ba-card-title">Lose 50%, and you need 100% just to break even.</h3>
        <p className="ba-card-sub">Gain needed to get back to where you started</p>
        <div className="fa-bars ps-bars">
            {LOSSES.map((l) => (
                <div key={l} className={`fa-bar-row ${l === 0.5 ? 'hi' : ''}`}>
                    <span className="fa-rate">Lose {l * 100}%</span>
                    <div className="fa-track">
                        <span className="fa-bar" style={{ width: `${(need(l) / need(0.75)) * 88}%` }} />
                        <span className="fa-val">{fmt(need(l))}</span>
                    </div>
                </div>
            ))}
        </div>
        <p className="ba-note">Gain needed = loss ÷ (100% − loss). The deeper the hole, the steeper the climb.</p>
    </div>
);

/* ---------- Article ---------- */
const PositionSizingArticle = () => (
    <>
        <Figure caption="Position sizing"><PositionBanner /></Figure>

        <p className="ba-lead">
            Real talk: most traders don't blow up because they pick bad stocks. They blow up because they
            put <strong>way too much</strong> on one trade. <span className="ba-emoji" aria-hidden="true">💀</span>
        </p>
        <p>
            How much you put on each trade has a name: <strong>position sizing</strong>. It's not flashy and it won't
            go viral. But it's the one skill that decides whether you're still trading next year.
        </p>

        <h2><span className="ba-num">1.</span> Meet Rohan and Aman <span className="ba-emoji" aria-hidden="true">👯</span></h2>
        <p>Two friends. Both start with ₹1,00,000. Both follow the <em>exact</em> same strategy. Only one thing is different:</p>
        <ul className="ba-list">
            <li><strong>Rohan</strong> risks ₹25,000 on every trade. Go big or go home. <span className="ba-emoji" aria-hidden="true">😤</span></li>
            <li><strong>Aman</strong> risks ₹2,000 on every trade. Slow and steady. <span className="ba-emoji" aria-hidden="true">😌</span></li>
        </ul>
        <p>Then the market does what markets do: 5 losing trades in a row. (Happens to everyone. Yes, even the pros.)</p>
        <Figure caption="Rohan vs Aman, illustrative"><RohanVsAman /></Figure>
        <p>
            Rohan is wiped out by trade four. Aman is down just ₹10,000. And when the winning streak finally shows
            up? Only one of them is still around to enjoy it.
        </p>
        <Quote>Same strategy. Same luck. Different size. Totally different ending.</Quote>

        <h2><span className="ba-num">2.</span> Your brain after a losing streak <span className="ba-emoji" aria-hidden="true">🧠</span></h2>
        <p>After 5 losses, your brain goes: <em>"I'm DUE a win. Double it!"</em> After 5 wins: <em>"This can't last. Go tiny."</em></p>
        <p>Plot twist: <strong>the market has no memory.</strong> Trade #6 has the exact same odds as trade #1.</p>
        <Figure caption="The gambler's fallacy"><GamblersFallacy /></Figure>
        <p>
            This trap has a name, the <strong>gambler's fallacy</strong>, and it has wrecked more accounts than bad
            strategies ever have. The fix is simple: pick a size rule and stick to it on every trade, win streak or not.
        </p>
        <Quote>The market has no memory. Your position size shouldn't either.</Quote>

        <h2><span className="ba-num">3.</span> Why big losses are a trap <span className="ba-emoji" aria-hidden="true">🕳️</span></h2>
        <p>
            Here's the maths nobody tells you: losses and gains are <strong>not</strong> equal. Lose 50%, and you need
            +100% just to get back to where you started. <span className="ba-emoji" aria-hidden="true">😬</span>
        </p>
        <Figure caption="Recovery maths: gain needed after a loss"><RecoveryMath /></Figure>
        <p>Small loss? Easy comeback. Big loss? Years of grinding just to get back to zero.</p>
        <Quote>Protect the capital. The profits will follow.</Quote>

        <h2><span className="ba-num">4.</span> Small account? Size smaller <span className="ba-emoji" aria-hidden="true">🤏</span></h2>
        <p>₹50,000 → ₹60,000 in a year is a <strong>20% return</strong>. That's elite. <span className="ba-emoji" aria-hidden="true">🔥</span></p>
        <p>
            But ₹10,000 <em>feels</em> small, so people go bigger to "make it worth it." That's exactly how small
            accounts turn into zero accounts.
        </p>
        <Quote>Boring returns, compounded, beat exciting blow-ups. Every time.</Quote>

        <h2>TL;DR, screenshot this <span className="ba-emoji" aria-hidden="true">📸</span></h2>
        <ul className="ba-takeaways">
            <li><mark className="ba-mark">How much you put in matters more than what you pick.</mark></li>
            <li>The market has no memory. Streaks don't change the odds.</li>
            <li>Lose 50%, need +100%. Don't dig that hole.</li>
            <li>Small account? Smaller size. Not bigger.</li>
            <li>Stay in the game. That's the whole cheat code. <span className="ba-emoji" aria-hidden="true">🎮</span></li>
        </ul>

        <SizeItPromo />

        <p className="ba-disclaimer">This article is for education only and is not investment or trading advice.</p>
    </>
);

export default PositionSizingArticle;
