import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { blogPosts } from '../../data/blogPosts';
import { TOOLS } from './toolsList';
import '../Courses.css';
import './Tools.css';


const CANDLES = [
    [62, 40, 'up'], [55, 28, 'dn'], [50, 36, 'up'], [44, 30, 'up'], [48, 22, 'dn'], [40, 34, 'up'],
    [34, 30, 'up'], [38, 20, 'dn'], [30, 34, 'up'], [24, 28, 'up'], [27, 18, 'dn'], [18, 32, 'up'],
    [14, 26, 'up'], [16, 16, 'dn'], [8, 30, 'up'],
];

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
const ToolShell = ({ eyebrow, title, accent, sub, calculator, children, articles = [] }) => {
    const reads = articles.map((id) => blogPosts.find((p) => p.id === id)).filter(Boolean);
    const { pathname } = useLocation();
    return (
        <div className="courses-page tl-page">
            <section className="courses-hero tl-hero">
                <div className="courses-orb orb-a" aria-hidden="true" />
                <div className="courses-orb orb-b" aria-hidden="true" />
                <svg className="courses-candles" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
                    {CANDLES.map(([top, h, dir], i) => {
                        const x = 10 + i * 19;
                        return (
                            <g key={i} className={`cc cc-${dir}`} style={{ animationDelay: `${i * 0.12}s` }}>
                                <line x1={x} y1={top - 6} x2={x} y2={top + h + 6} />
                                <rect x={x - 4} y={top} width="8" height={h} rx="1.5" />
                            </g>
                        );
                    })}
                </svg>
                <div className="container courses-hero-inner">
                    {pathname !== '/tools' && <Link to="/tools" className="tl-back">← All free tools</Link>}
                    <span className="courses-eyebrow"><span className="courses-pulse" aria-hidden="true" /> {eyebrow}</span>
                    <h1 className="courses-title">{title} <span className="courses-shimmer">{accent}</span></h1>
                    <p className="courses-subtitle">{sub}</p>
                </div>
            </section>

            <section className="tl-body">
                <div className="container">
                    <div className="tl-card">{calculator}</div>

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
