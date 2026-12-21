import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { blogPosts } from '../../data/blogPosts';
import { TOOLS } from './toolsList';
import { inrShort } from './format';
import './Tools.css';


// Hero console: ₹10,000 a month for 20 years at 12% a year (monthly compounding, paid at the start of each month).
const SIP = (() => {
    const monthly = 10000, r = 0.12 / 12, years = 20;
    const fv = (y) => (y === 0 ? 0 : monthly * ((Math.pow(1 + r, y * 12) - 1) / r) * (1 + r));
    const top = fv(years);
    const invested = monthly * 12 * years;
    const X = (y) => 8 + (y / years) * 304;      // x: 8 → 312
    const Y = (v) => 132 - (v / top) * 116;      // y: 132 → 16
    const curve = Array.from({ length: years + 1 }, (_, y) => `${y ? 'L' : 'M'}${X(y).toFixed(1)} ${Y(fv(y)).toFixed(1)}`).join(' ');
    return {
        top, invested, gains: top - invested,
        curve,
        area: `${curve} L${X(years)} 132 L${X(0)} 132 Z`,
        line: `M${X(0)} 132 L${X(years)} ${Y(invested).toFixed(1)}`,
        end: { x: X(years), y: Y(top) },
    };
})();

// Counts up to the final value once (the prerendered page shows the final value straight away).
const useCountUp = (target, ms = 2000) => {
    const [v, setV] = useState(target);
    useEffect(() => {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
        let raf, start;
        const tick = (t) => {
            start ??= t;
            const k = Math.min(1, (t - start) / ms);
            setV(target * (1 - Math.pow(1 - k, 3)));
            if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [target, ms]);
    return v;
};

const Console = () => {
    const value = useCountUp(SIP.top);
    return (
        <figure className="ftk-console" aria-label="Example: ₹10,000 a month for 20 years at 12% a year could grow to about ₹99.91 lakh">
            <div className="ftk-console-top" aria-hidden="true">
                <span className="ftk-dots"><i /><i /><i /></span>
                <span>SIP Calculator</span>
                <span className="ftk-live">Live</span>
            </div>
            <div className="ftk-console-body" aria-hidden="true">
                <span className="ftk-console-label">₹10,000 a month · 12% a year · 20 years</span>
                <strong className="ftk-console-value">{inrShort(value)}</strong>
                <svg viewBox="0 0 320 140" className="ftk-console-chart">
                    <defs>
                        <linearGradient id="ftk-area" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="#7fcab8" stopOpacity="0.35" />
                            <stop offset="1" stopColor="#7fcab8" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    {[35, 70, 105].map((y) => <line key={y} className="ftk-gridline" x1="8" x2="312" y1={y} y2={y} />)}
                    <path className="ftk-area" d={SIP.area} fill="url(#ftk-area)" />
                    <path className="ftk-inv" d={SIP.line} />
                    <path className="ftk-curve" d={SIP.curve} pathLength="1" />
                    <circle className="ftk-end" cx={SIP.end.x} cy={SIP.end.y} r="5" />
                </svg>
                <div className="ftk-chips">
                    <span><i className="inv" />Invested <b>{inrShort(SIP.invested)}</b></span>
                    <span><i className="gain" />Gains <b>{inrShort(SIP.gains)}</b></span>
                </div>
            </div>
            <figcaption>Illustration only. Returns are not guaranteed.</figcaption>
        </figure>
    );
};

const FORMULAS = [
    'SIP  FV = P × [(1 + r)ⁿ − 1] ÷ r × (1 + r)',
    'CAGR = (End ÷ Start)^(1 ÷ years) − 1',
    'Shares = Risk amount ÷ (Entry − Stop-loss)',
    'Risk amount = Capital × Risk %',
    'Gains = Value − Invested',
];

const Ticker = () => (
    <div className="ftk-ticker" aria-hidden="true">
        <div className="ftk-ticker-track">
            {[...FORMULAS, ...FORMULAS].map((f, i) => <span key={i}>{f}</span>)}
        </div>
    </div>
);

/** A labelled number box with a matching slider. */
export const Field = ({ label, value, onChange, min, max, step = 1, prefix, suffix, hint }) => {
    const set = (v) => onChange(v === '' ? '' : Number(v));
    const sliderVal = Math.min(max, Math.max(min, Number(value) || 0));
    return (
        <label className="tl-field">
            <span className="tl-field-top">
                <span className="tl-label">{label}</span>
                <span className="tl-box">
                    {prefix && <span className="tl-affix">{prefix}</span>}
                    <input type="number" inputMode="decimal" value={value} min={min} step={step} onChange={(e) => set(e.target.value)} aria-label={label} />
                    {suffix && <span className="tl-affix">{suffix}</span>}
                </span>
            </span>
            <input className="tl-range" type="range" min={min} max={max} step={step} value={sliderVal}
                onChange={(e) => set(e.target.value)} aria-hidden="true" tabIndex={-1}
                style={{ '--p': `${((sliderVal - min) / (max - min)) * 100}%` }} />
            {hint && <span className="tl-hint">{hint}</span>}
        </label>
    );
};

/** Page frame shared by every calculator: hero, the calculator, the explainer and related links. */
const ToolShell = ({ eyebrow, title, accent, sub, calculator, children, articles = [], plain = false }) => {
    const reads = articles.map((id) => blogPosts.find((p) => p.id === id)).filter(Boolean);
    const { pathname } = useLocation();
    const isHub = pathname === '/tools';
    return (
        <div className="tl-page">
            <section className={`ftk-hero ${isHub ? 'is-hub' : 'is-tool'}`}>
                <div className="ftk-glow g1" aria-hidden="true" />
                <div className="ftk-glow g2" aria-hidden="true" />
                <div className="container ftk-hero-inner">
                    <div className="ftk-copy">
                        {!isHub && <Link to="/tools" className="ftk-back">← All free tools</Link>}
                        <span className="ftk-pill"><span className="ftk-pulse" aria-hidden="true" />{eyebrow}</span>
                        <h1 className="ftk-title">{title} <span className="ftk-shimmer">{accent}</span></h1>
                        <p className="ftk-sub">{sub}</p>
                        <ul className="ftk-perks">
                            <li>No sign-up</li><li>No ads</li><li>Every formula shown</li>
                        </ul>
                    </div>
                    {isHub && <Console />}
                </div>
                <Ticker />
            </section>

            <section className="tl-body">
                <div className="container">
                    {plain ? calculator : <div className="tl-card">{calculator}</div>}

                    <article className="tl-explain">{children}</article>

                    <div className="tl-more">
                        {reads.length > 0 && (
                            <div className="tl-more-col">
                                <h2>Read next</h2>
                                <ul>{reads.map((p) => <li key={p.id}><Link to={`/blog/${p.id}`}>{p.title}</Link></li>)}</ul>
                            </div>
                        )}
                        <div className="tl-more-col">
                            <h2>More free tools</h2>
                            <ul>
                                {TOOLS.filter((t) => t.path !== pathname).map((t) => <li key={t.path}><Link to={t.path}>{t.name}</Link></li>)}
                                <li><Link to="/quiz/market-iq">Market IQ quiz</Link></li>
                            </ul>
                        </div>
                    </div>

                    <p className="tl-disclaimer">
                        For education only, not investment advice. Results are illustrations based on the numbers you enter;
                        actual returns vary and are not guaranteed. Investments in the securities market are subject to market risks.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default ToolShell;
