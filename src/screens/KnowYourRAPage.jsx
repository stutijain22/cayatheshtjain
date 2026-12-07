import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { SEBI_REG_NO } from '../data/registration';
import { SOCIAL_PROFILES } from '../data/social';
import { LEDGER } from '../data/knowYourRA';
import './KnowYourRAPage.css';

const MARKETS = ['Equities', 'F&O', 'Swing', 'BTST', 'Price action', 'Long-term investing'];

const STEPS = [
    ['Understand the business', 'Before the chart, the numbers: what the company earns, what it owes, and whether the story holds up.'],
    ['Read the price', 'Price action and structure show what the market is doing right now, not what we hope it will do.'],
    ['Size the risk', "Decide how much you're willing to lose before you think about how much you could make."],
    ['Respect the stop-loss', 'A stop-loss is a decision made with a clear head. Moving it later is a decision made with a nervous one.'],
];

const PROMISES = [
    ['You\'ll always get the "why"', 'A rationale and the risks with every research view.'],
    ["You'll never get hype", 'No "sure-shot" calls, no guaranteed returns, no fake urgency.'],
    ['You can learn for free', 'On YouTube, Instagram and my free Telegram community.'],
    ['You can go deeper', 'With structured research in my paid Telegram group.'],
];

const Ledger = () => {
    const [posted, setPosted] = useState(() => LEDGER.map(() => false));
    const count = posted.filter(Boolean).length;
    const done = count === LEDGER.length;
    const post = (i) => setPosted((p) => p.map((v, k) => (k === i ? true : v)));

    return (
        <div className={`kp-ledger ${done ? 'is-tallied' : ''}`}>
            <p className="kp-label">02 · Pick your side</p>
            <h2 className="kp-h2">So, which side do you want to be on?</h2>
            <p className="kp-ledger-hint">Tap each entry on the left to see what the prepared side does instead.</p>

            <div className="kp-t">
                <div className="kp-col kp-col-un">
                    <p className="kp-colhead">The unprepared side</p>
                    {LEDGER.map(([bad], i) => (
                        <div className="kp-row" key={bad}>
                            <button type="button" className="kp-entry" aria-pressed={posted[i]} disabled={posted[i]} onClick={() => post(i)}>
                                {bad}
                            </button>
                        </div>
                    ))}
                </div>
                <div className="kp-col kp-col-pre" aria-live="polite">
                    <p className="kp-colhead">The prepared side</p>
                    {LEDGER.map(([, good], i) => (
                        <div className="kp-row" key={good}>
                            {posted[i]
                                ? <span className="kp-post is-on">{good}</span>
                                : <span className="kp-ghost" aria-hidden="true">Tap the left side to reveal</span>}
                        </div>
                    ))}
                </div>
            </div>

            <div className="kp-progress" role="progressbar" aria-label="Entries posted" aria-valuemin={0} aria-valuemax={LEDGER.length} aria-valuenow={count}>
                <span style={{ width: `${(count / LEDGER.length) * 100}%` }} />
            </div>
            <div className="kp-total">
                <span>
                    <strong>{count} of {LEDGER.length}</strong> entries posted
                    {count > 0 && (
                        <button type="button" className="kp-reset" onClick={() => setPosted(LEDGER.map(() => false))}>Start again</button>
                    )}
                </span>
                <span className="kp-tally">Prepared side</span>
            </div>
            {done && <p className="kp-after">That's the side I want you on, and that's why this platform exists.</p>}
        </div>
    );
};

const KnowYourRAPage = () => {
    const telegram = SOCIAL_PROFILES.telegram;

    return (
        <div className="kp-page">
            {/* ---------- Hero: split editorial layout, unique to this page ---------- */}
            <section className="kp-hero">
                <div className="kp-hero-copy">
                    <Reveal direction="up" once>
                        <p className="kp-kicker"><span aria-hidden="true" />Know your Research Analyst</p>
                        <h1 className="kp-title">
                            <span className="kp-title-lead">When did you last buy a stock because someone said,</span>
                            <span className="kp-title-big">"Yeh toh <em>udega</em>"?<span className="kp-caret" aria-hidden="true" /></span>
                        </h1>
                        <p className="kp-subtitle">
                            Hi, I'm Yathesht Jain, a Chartered Accountant and SEBI Registered Research Analyst. This is the
                            story of why this platform exists, and how I want you to trade.
                        </p>
                        <div className="kp-hero-ctas">
                            <a href="#kp-sides" className="kp-hero-btn kp-hero-btn-dark">
                                Pick your side <span aria-hidden="true">→</span>
                            </a>
                            <Link to="/" state={{ scrollTo: 'pricing' }} className="kp-hero-btn kp-hero-btn-line">See research plans</Link>
                        </div>
                    </Reveal>
                </div>

                <div className="kp-hero-visual">
                    <figure className="kp-hero-photo">
                        <img src="/blog/yathesht-desk-cutout.webp" alt="CA Yathesht Jain" width="729" height="760" fetchpriority="high" />
                    </figure>
                    <ul className="kp-hero-tab" aria-label="Credentials">
                        <li>CA</li>
                        <li>SEBI RA</li>
                        <li>Investor</li>
                    </ul>
                </div>
            </section>

            {/* ---------- Credentials strip: the photo "stands" on it ---------- */}
            <section className="kp-creds" aria-label="Credentials">
                <ul className="container">
                    <li><strong>7+</strong><span>Years in the markets</span></li>
                    <li><strong>CA</strong><span>Chartered Accountant</span></li>
                    <li><strong>SEBI RA</strong><span>Reg. No. {SEBI_REG_NO}</span></li>
                </ul>
            </section>

            <div className="kp-body">
                {/* ---------- Story ---------- */}
                <section className="container kp-narrow">
                    <Reveal direction="up" once>
                        <p className="kp-label">01 · The story</p>
                        <div className="kp-story kp-dropcap">
                            <p>
                                Be honest. Almost all of us have done it: a WhatsApp forward, a friend's "pakka tip", a
                                screenshot of someone else's profit. And most of us learned the same lesson the expensive way.
                            </p>
                            <p>
                                Over ten years as a CA, one habit became second nature to me: <strong>if a number doesn't add
                                up, you don't accept it. You ask why.</strong>
                            </p>
                            <p>
                                The market needs the same habit. Every trade has two sides, a buyer and a seller. One has done
                                the homework: read the business, studied the chart, planned the exit before the entry. The
                                other is running on hope.
                            </p>
                        </div>
                        <blockquote className="kp-pull">
                            <span className="kp-pull-mark" aria-hidden="true">“</span>
                            The market doesn't care how hard you worked for your money. It only cares how <em>prepared</em> you
                            are when you put it in.
                        </blockquote>
                    </Reveal>
                </section>

                {/* ---------- Interactive ledger ---------- */}
                <section className="kp-band" id="kp-sides">
                    <div className="container kp-narrow">
                        <Reveal direction="up" once>
                            <Ledger />
                        </Reveal>
                    </div>
                </section>

                {/* ---------- What I trade, and how ---------- */}
                <section className="container kp-wide">
                    <Reveal direction="up" once>
                        <p className="kp-label">03 · The process</p>
                        <h2 className="kp-h2">What I trade, and how</h2>
                        <p className="kp-lead">For over 7 years, I've traded across these markets. Every lesson went into one simple process.</p>
                        <div className="kp-tags">
                            {MARKETS.map((m) => <span key={m}>{m}</span>)}
                        </div>
                        <ol className="kp-timeline">
                            {STEPS.map(([title, text], i) => (
                                <li key={title} style={{ '--i': i }}>
                                    <span className="kp-tl-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </li>
                            ))}
                        </ol>
                    </Reveal>
                </section>

                {/* ---------- Promise ---------- */}
                <section className="container kp-narrow">
                    <Reveal direction="up" once>
                        <p className="kp-label">04 · My promise</p>
                        <h2 className="kp-h2">My promise to you</h2>
                        <ul className="kp-promise">
                            {PROMISES.map(([title, text]) => (
                                <li key={title}>
                                    <span className="kp-check" aria-hidden="true">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                                    </span>
                                    <strong>{title}</strong>
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </section>

                {/* ---------- Close ---------- */}
                <section className="container kp-narrow">
                    <Reveal direction="up" once>
                        <div className="kp-close">
                            <p className="kp-close-quote">
                                Research with the reasoning, the risks, and a plan. <em>Every time.</em>
                            </p>
                            <div className="kp-ctas">
                                {telegram ? (
                                    <a className="kp-btn kp-btn-main" href={telegram} target="_blank" rel="noopener noreferrer">Join the free Telegram group</a>
                                ) : (
                                    <Link className="kp-btn kp-btn-main" to="/" state={{ scrollTo: 'ecosystem' }}>Join the free community</Link>
                                )}
                                <Link className="kp-btn kp-btn-ghost" to="/" state={{ scrollTo: 'pricing' }}>See research plans</Link>
                            </div>
                            <div className="kp-sign">
                                <span>Ready to trade with a plan instead of a tip?</span>
                                <img src="/signature-light.svg" alt="CA Yathesht Jain" width="385" height="89" />
                            </div>
                        </div>
                        <p className="kp-disc">
                            Investments in securities market are subject to market risks. Read all related documents carefully
                            before investing. Registration granted by SEBI and certification from NISM in no way guarantee
                            performance of the intermediary or provide any assurance of returns to investors.
                        </p>
                    </Reveal>
                </section>
            </div>
        </div>
    );
};

export default KnowYourRAPage;
