import React, { useEffect, useState } from 'react';
import './Landing.css';
import { SEBI_REG_NO } from '../data/registration';

// Thin teal→green bar at the top of the landing page that fills as you scroll.
export const ScrollProgress = () => {
    const [p, setP] = useState(0);
    useEffect(() => {
        let raf = 0;
        const update = () => {
            raf = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, []);
    return <div className="lp-progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
};

// Slim scrolling strip of real credentials / service facts (no figures or claims beyond these).
const TRUST_ITEMS = [
    'SEBI Registered Research Analyst',
    `Reg. No. ${SEBI_REG_NO}`,
    'Chartered Accountant',
    '7+ Years in Trading & Investing',
    '"Double Engine" Research — Fundamentals + Technicals',
    'Detailed Research Reports',
    'Buy & Sell Alerts',
    'Updates on Telegram & WhatsApp',
];

export const TrustTicker = () => (
    <div className="lp-ticker" aria-label="Highlights">
        <div className="lp-ticker-track">
            {[...TRUST_ITEMS, ...TRUST_ITEMS].map((t, i) => (
                <span key={i} className="lp-ticker-item" aria-hidden={i >= TRUST_ITEMS.length ? 'true' : undefined}>
                    <span className="lp-ticker-dot" />{t}
                </span>
            ))}
        </div>
    </div>
);
