import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './Project.css';
import './Landing.css';
import { SEBI_REG_NO } from '../data/registration';

// Counts 1 → 2 → … → `to` in whole steps (starting at 1) each time it scrolls into view.
const CountUp = ({ to, suffix = '', stepMs = 260, startDelay = 600 }) => {
    const ref = useRef(null);
    const [n, setN] = useState(to);          // show the final value until it comes into view
    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        let timers = [];
        const clear = () => { timers.forEach(clearTimeout); timers = []; };
        const run = () => {
            clear();
            setN(1);                         // always start at 1 (never 0)
            for (let i = 2; i <= to; i += 1) {
                timers.push(setTimeout(() => setN(i), startDelay + (i - 2) * stepMs));
            }
        };
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) run();
            else { clear(); setN(1); }   // reset off-screen so it never rolls backwards in view
        }, { threshold: 0.6 });
        io.observe(el);
        return () => { io.disconnect(); clear(); };
    }, [to, stepMs, startDelay]);
    // Odometer: one reel of 0–9 per digit; the reel slides to the current digit.
    // `ref` stays on the outer span (observed) so the counter isn't reset mid-count.
    const width = String(to).length;
    const digits = String(n).padStart(width, ' ').split('');
    return (
        <span ref={ref} className="lp-odo" aria-label={`${to}${suffix}`}>
            {digits.map((d, i) => (
                <span key={i} className="lp-odo-cell" aria-hidden="true">
                    <span className="lp-odo-reel" style={{ transform: `translateY(-${d === ' ' ? 0 : Number(d) * 10}%)` }}>
                        {Array.from({ length: 10 }, (_, k) => <span key={k}>{d === ' ' ? '' : k}</span>)}
                    </span>
                </span>
            ))}
            <span className={`lp-odo-suffix ${n === to ? 'is-on' : ''}`} aria-hidden="true">{suffix}</span>
        </span>
    );
};

const KnowYourRA = () => {
    return (
        <div className="page2-section" id="know-your-ra">
            <div className="page2-container">
                <div className="page2-card">
                    <div className="page2-layout">
                        <Reveal direction="left" className="page2-content-column">
                            <h2 className="page2-title">Meet the analyst behind <span className="lp-kyra-accent">your research</span></h2>
                            <div className="page2-info">
                                <p className="page2-text">
                                    I'm Yathesht Jain, a Chartered Accountant and <mark className="lp-mark">SEBI Registered Research Analyst</mark>.
                                    Over ten years as a CA taught me one habit: if a number doesn't add up, you don't accept it. You ask why.
                                </p>
                                <p className="page2-text">
                                    For over 7 years, I've brought that habit to the markets: equities, F&amp;O, swing, BTST and long-term
                                    investing. Here you'll get research with the reasoning behind it and the risks stated upfront. No hype,
                                    no "sure-shot" calls.
                                </p>
                                <p className="page2-text highlight">
                                    I'm not here to make you depend on my calls. I'm here to make you the prepared side of every trade.
                                </p>
                            </div>
                            <div className="lp-stats">
                                <div className="lp-stat">
                                    <span className="lp-stat-value lp-serif"><CountUp to={7} suffix="+" /></span>
                                    <span className="lp-stat-label">Years in Trading &amp; Investing</span>
                                </div>
                                <div className="lp-stat">
                                    <span className="lp-stat-value lp-serif">CA</span>
                                    <span className="lp-stat-label">Chartered Accountant</span>
                                </div>
                                <div className="lp-stat">
                                    <span className="lp-stat-value lp-serif">SEBI</span>
                                    <span className="lp-stat-label">Registered RA · {SEBI_REG_NO}</span>
                                </div>
                            </div>
                            <Link to="/know-your-ra" className="lp-kyra-more">Read my story, process and promise <span aria-hidden="true">→</span></Link>
                            <p className="lp-kyra-note">Content on this site is for education and information, not personalised investment advice.</p>
                        </Reveal>
                        <Reveal direction="right" className="page2-image-column">
                            <div className="image-wrapper">
                                <img src="/profile-clean.webp" alt="CA Yathesht Jain, SEBI Registered Research Analyst" className="profile-img" width="1183" height="1967" />
                                <div className="image-decoration"></div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KnowYourRA;
