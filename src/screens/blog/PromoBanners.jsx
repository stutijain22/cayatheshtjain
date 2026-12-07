import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PLANS, formatINRShort } from '../../data/plans';
import { blogPosts } from '../../data/blogPosts';

// In-article promotional banners with CA Yathesht Jain's photo.
// Mid-article photo ads (one per article, vary them): <PlansPromo /> (dark, photo left), <HomeworkPromo /> (light, photo right),
// <SpotlightPromo /> (dark, photo in a gold arch).
// End of article: <JourneyPromo />, <SignOffPromo nextId />, <RelatedPromo currentId /> (no photo, no prices),
// or <EnrollPromo /> / <WelcomePromo /> / <SizeItPromo /> / <TicketPromo /> / <TerminalPromo /> (photo + plans).
// Interactive mid-article ad without photo or prices: <PatternQuizPromo />.

const PHOTO = '/blog/yathesht-cutout.webp';
const MONTHS = { 'Yearly': 12, '6 Months': 6, '3 Months': 3 };
const perMonth = (p) => p.price / (MONTHS[p.duration] || parseInt(p.duration, 10) || 12);
const cheapest = PLANS.reduce((a, b) => (perMonth(b) < perMonth(a) ? b : a), PLANS[0]);
// the plan the pricing section highlights (the one with a badge, e.g. Elite: "Most complete")
const featured = PLANS.find((p) => p.badge) || PLANS[PLANS.length - 1];
const featuredLabel = featured.badge || 'Most complete';
const toPricing = { pathname: '/' };
const pricingState = { scrollTo: 'pricing' };

const Photo = ({ className = '' }) => (
    <img
        src={PHOTO}
        alt="CA Yathesht Jain, SEBI Registered Research Analyst"
        className={`pb-photo ${className}`}
        loading="lazy"
        width="469"
        height="900"
    />
);

/* Mid-article strip */
export const PlansPromo = () => (
    <aside className="pb pb-plans" aria-label="Research plans by CA Yathesht Jain">
        <span className="pb-dots" aria-hidden="true" />
        <span className="pb-wave" aria-hidden="true" />
        <Photo />
        <div className="pb-copy">
            <span className="pb-kicker">SEBI Registered Research Analyst</span>
            <h3 className="pb-title">Research you can <em>act on.</em></h3>
            <ul className="pb-chips">
                <li>Detailed research reports</li>
                <li>Buy &amp; sell alerts</li>
                <li>Market updates</li>
            </ul>
            <div className="pb-row">
                <Link to={toPricing} state={pricingState} className="pb-btn gold">
                    View Plans <span aria-hidden="true">→</span>
                </Link>
                <span className="pb-from">from <strong>{formatINRShort(Math.round(perMonth(cheapest)))}</strong>/month</span>
            </div>
        </div>
    </aside>
);

const annual = PLANS.find((p) => p.id === 'annual') || PLANS[PLANS.length - 1];
const ideas = (annual.features.find((f) => /stock ideas/i.test(f)) || '').replace(/\s*stock ideas/i, '').replace('-', '–');

/* Mid-article ad, light variant: photo on the right */
export const HomeworkPromo = () => (
    <aside className="hp" aria-label="Research by CA Yathesht Jain">
        <div className="hp-copy">
            <span className="hp-kicker">From CA Yathesht Jain · SEBI Registered RA</span>
            <h3 className="hp-title">Let us do the <em>homework</em> for you.</h3>
            <p className="hp-text">Every idea is backed by a detailed research report on the business and its numbers, so you can invest with conviction.</p>
            <div className="hp-stats">
                {ideas && <div><strong>{ideas}</strong><span>Stock ideas a year</span></div>}
                <div><strong>Detailed</strong><span>Research reports</span></div>
                <div><strong>Timely</strong><span>Buy &amp; sell alerts</span></div>
            </div>
            <div className="hp-row">
                <Link to={toPricing} state={pricingState} className="hp-btn">
                    Explore research plans <span aria-hidden="true">→</span>
                </Link>
            </div>
        </div>
        <div className="hp-photo-wrap">
            <span className="hp-disc" aria-hidden="true" />
            <Photo className="hp-photo" />
        </div>
    </aside>
);

/* End-of-article closing note (no prices: the plans are pitched once, in PlansPromo) */
export const JourneyPromo = ({ subtitle = 'Simple, honest guides to building wealth, one asset at a time.' }) => (
    <aside className="pb pb-journey" aria-label="Before you go">
        <span className="pb-dots" aria-hidden="true" />
        <span className="pb-wave" aria-hidden="true" />
        <div className="pb-copy">
            <span className="pb-kicker">Before you go</span>
            <h3 className="pb-title">Your <em>investment journey</em> starts here.</h3>
            <p className="pb-sub">{subtitle}</p>
            <div className="pb-row">
                <Link to="/blog" className="pb-btn gold">
                    Explore more articles <span aria-hidden="true">→</span>
                </Link>
                <Link to="/courses" className="pb-btn ghost">Courses · Coming soon</Link>
            </div>
        </div>
    </aside>
);

/* End-of-article sign-off, centred variant: suggests the next article + signature */
export const SignOffPromo = ({ nextId, subtitle = 'Simple, honest guides to building wealth, one business at a time.' }) => {
    const next = blogPosts.find((p) => p.id === nextId);
    return (
        <aside className="so" aria-label="Before you go">
            <span className="so-orn" aria-hidden="true"><span>◇</span></span>
            <span className="pb-kicker">Before you go</span>
            <h3 className="so-title">Keep reading. Keep <em>compounding.</em></h3>
            <p className="so-sub">{subtitle}</p>

            {next && (
                <Link to={`/blog/${next.id}`} className="so-next">
                    {next.image && <img src={next.image} alt={next.imageAlt || next.title} loading="lazy" />}
                    <span className="so-next-copy">
                        <span className="so-next-label">Up next · {next.category}</span>
                        <strong>{next.title}</strong>
                        <span className="so-next-go">Read article <span aria-hidden="true">→</span></span>
                    </span>
                </Link>
            )}

            <img className="so-sign" src="/signature-footer.svg" alt="CA Yathesht Jain" loading="lazy" />
            <Link to="/courses" className="so-courses">Courses are coming soon. Get notified <span aria-hidden="true">→</span></Link>
        </aside>
    );
};

/* Mid-article ad, variant 3: desk photo framed in a gold arch */
export const SpotlightPromo = ({ showPrice = true }) => (
    <aside className="sp" aria-label="Research by CA Yathesht Jain">
        <span className="sp-frame" aria-hidden="true" />
        <div className="sp-copy">
            <span className="pb-kicker">Research by CA Yathesht Jain</span>
            <h3 className="sp-title">200 pages, <em>distilled.</em></h3>
            <p className="sp-text">
                Every stock idea in our research comes with a detailed report on the business, its numbers and its
                management, written in plain words.
            </p>
            <div className="pb-row">
                <Link to={toPricing} state={pricingState} className="sp-btn">
                    See research plans <span aria-hidden="true">→</span>
                </Link>
                {showPrice && <span className="pb-from">from <strong>{formatINRShort(Math.round(perMonth(cheapest)))}</strong>/month</span>}
            </div>
        </div>
        <div className="sp-arch">
            <img src="/blog/yathesht-desk-cutout.webp" alt="CA Yathesht Jain at his desk" loading="lazy" width="729" height="760" />
        </div>
    </aside>
);

/* End-of-article, variant 3: light card with links to the other articles */
export const RelatedPromo = ({ currentId, subtitle = 'Simple, honest guides to building wealth.' }) => {
    const others = blogPosts.filter((p) => p.id !== currentId).slice(0, 2);
    return (
        <aside className="rp" aria-label="Before you go">
            <div className="rp-main">
                <span className="rp-kicker">Before you go</span>
                <h3 className="rp-title">Your <em>investment journey</em> starts here.</h3>
                <p className="rp-sub">{subtitle}</p>
                <Link to="/courses" className="rp-courses">Courses · Coming soon <span aria-hidden="true">→</span></Link>
            </div>
            {others.length > 0 && (
                <div className="rp-list">
                    <span className="rp-list-head">Keep reading</span>
                    {others.map((p) => (
                        <Link key={p.id} to={`/blog/${p.id}`} className="rp-item">
                            <span className="rp-item-cat">{p.category}</span>
                            <strong>{p.title}</strong>
                            <span className="rp-arrow" aria-hidden="true">→</span>
                        </Link>
                    ))}
                </div>
            )}
        </aside>
    );
};

/* End-of-article, variant 4: photo + plan tiles + enrol CTA */
export const EnrollPromo = ({ subtitle = 'Simple, honest guides to building wealth.', photo = 'tux' }) => (
    <aside className={`ep ${photo === 'desk' ? 'ep-desk' : ''}`} aria-label="Start your investment journey">
        <span className="ep-glow" aria-hidden="true" />
        <div className="ep-copy">
            <span className="pb-kicker">Before you go</span>
            <h3 className="ep-title">Your <em>investment journey</em> starts here.</h3>
            <p className="ep-sub">{subtitle}</p>
            <div className="ep-plans">
                {PLANS.map((p) => (
                    <Link key={p.id} to={toPricing} state={pricingState} className={`ep-plan ${p.id === featured.id ? 'best' : ''}`}>
                        {p.id === featured.id && <span className="ep-best">{featuredLabel}</span>}
                        <span className="ep-plan-name">{p.name}</span>
                        <strong>{formatINRShort(p.price)}</strong>
                        <span className="ep-plan-dur">{p.duration}</span>
                        <span className="ep-plan-pm">≈ {formatINRShort(Math.round(perMonth(p)))}/month</span>
                    </Link>
                ))}
            </div>
            <div className="pb-row">
                <Link to={toPricing} state={pricingState} className="pb-btn gold">
                    Enroll now <span aria-hidden="true">→</span>
                </Link>
                <Link to="/blog" className="pb-btn ghost">Keep reading</Link>
            </div>
        </div>
        <div className="ep-photo-wrap">
            <span className="ep-ring" aria-hidden="true" />
            {photo === 'desk'
                ? <img src="/blog/yathesht-desk-cutout.webp" alt="CA Yathesht Jain at his desk" className="pb-photo ep-photo" loading="lazy" width="729" height="760" />
                : <Photo className="ep-photo" />}
            <span className="ep-badge">CA · SEBI Registered RA</span>
        </div>
    </aside>
);

/* End-of-article, variant 5: light card, welcome photo centred on top, plans as a ribbon */
export const WelcomePromo = ({
    title = <>Your <em>trading journey</em> starts here.</>,
    subtitle = 'Size small, stay long, and let compounding cook.',
}) => (
    <aside className="wp" aria-label="Start your journey">
        <div className="wp-photo">
            <span className="wp-halo" aria-hidden="true" />
            <img src="/blog/yathesht-welcome-cutout.webp" alt="CA Yathesht Jain, arms open in welcome" loading="lazy" width="1414" height="620" />
        </div>
        <div className="wp-body">
            <span className="wp-orn" aria-hidden="true"><span>◇</span></span>
            <span className="wp-kicker">Before you go</span>
            <h3 className="wp-title">{title}</h3>
            <p className="wp-sub">{subtitle}</p>
            <div className="wp-ribbon">
                {PLANS.map((p) => (
                    <Link key={p.id} to={toPricing} state={pricingState} className={`wp-plan ${p.id === featured.id ? 'best' : ''}`}>
                        {p.id === featured.id && <span className="wp-best">{featuredLabel}</span>}
                        <span className="wp-plan-name">{p.name}</span>
                        <strong>{formatINRShort(p.price)}</strong>
                        <span className="wp-plan-pm">≈ {formatINRShort(Math.round(perMonth(p)))}/month</span>
                    </Link>
                ))}
            </div>
            <div className="wp-row">
                <Link to={toPricing} state={pricingState} className="wp-btn">
                    Enroll now <span aria-hidden="true">→</span>
                </Link>
                <Link to="/blog" className="wp-link">Keep reading <span aria-hidden="true">→</span></Link>
            </div>
        </div>
    </aside>
);

/* End-of-article, variant 6: photo behind a "desk" stage + live position-size calculator + plans */
const num = (v) => Number(String(v).replace(/[^0-9.]/g, '')) || 0;

export const SizeItPromo = () => {
    const [capital, setCapital] = useState('100000');
    const [risk, setRisk] = useState(2);
    const [entry, setEntry] = useState('500');
    const [stop, setStop] = useState('480');

    const riskAmt = (num(capital) * risk) / 100;
    const perShare = num(entry) - num(stop);
    const valid = num(capital) > 0 && num(entry) > 0 && perShare > 0;
    const qty = valid ? Math.floor(riskAmt / perShare) : 0;
    const exposure = qty * num(entry);
    const safe = risk <= 2;

    return (
        <aside className="si" aria-label="Position size calculator and plans">
            <div className="si-stage">
                <span className="si-glow" aria-hidden="true" />
                <span className="si-bubble">Let's size it right <span aria-hidden="true">👇</span></span>
                <img src="/blog/yathesht-welcome-cutout.webp" alt="CA Yathesht Jain, arms open in welcome" loading="lazy" width="1414" height="620" />
            </div>

            <div className="si-body">
                <span className="si-kicker">Before you go · try it</span>
                <h3 className="si-title">Your <em>trading journey</em> starts here.</h3>
                <p className="si-sub">Size small, stay long, and let compounding cook.</p>

                <div className="si-grid">
                    <div className="si-calc">
                        <span className="si-calc-head">Position size calculator</span>
                        <label className="si-field">
                            <span>Capital</span>
                            <span className="si-input"><b>₹</b><input inputMode="numeric" value={capital} onChange={(e) => setCapital(e.target.value)} aria-label="Capital in rupees" /></span>
                        </label>
                        <label className="si-field si-range">
                            <span>Risk per trade <strong>{risk}%</strong></span>
                            <input type="range" min="0.5" max="5" step="0.5" value={risk} onChange={(e) => setRisk(Number(e.target.value))} aria-label="Risk per trade percent" />
                        </label>
                        <div className="si-two">
                            <label className="si-field">
                                <span>Entry price</span>
                                <span className="si-input"><b>₹</b><input inputMode="decimal" value={entry} onChange={(e) => setEntry(e.target.value)} aria-label="Entry price" /></span>
                            </label>
                            <label className="si-field">
                                <span>Stop-loss</span>
                                <span className="si-input"><b>₹</b><input inputMode="decimal" value={stop} onChange={(e) => setStop(e.target.value)} aria-label="Stop-loss price" /></span>
                            </label>
                        </div>

                        <div className="si-result" aria-live="polite">
                            {valid ? (
                                <>
                                    <div className="si-out">
                                        <span>Max risk</span><strong>{formatINRShort(Math.round(riskAmt))}</strong>
                                    </div>
                                    <div className="si-out big">
                                        <span>Buy up to</span><strong>{qty.toLocaleString('en-IN')} shares</strong>
                                    </div>
                                    <div className="si-out">
                                        <span>Position value</span><strong>{formatINRShort(Math.round(exposure))}</strong>
                                    </div>
                                    <span className={`si-verdict ${safe ? 'ok' : 'warn'}`}>
                                        {safe ? 'Aman approved 😌' : 'Rohan territory 😬'}
                                    </span>
                                </>
                            ) : (
                                <span className="si-hint">Enter a stop-loss below your entry price to see your size.</span>
                            )}
                        </div>
                        <small className="si-note">Illustrative calculator for education only.</small>
                    </div>

                    <div className="si-plans">
                        <span className="si-calc-head">Want ideas with entry &amp; stop-loss?</span>
                        {PLANS.map((p) => (
                            <Link key={p.id} to={toPricing} state={pricingState} className={`si-plan ${p.id === featured.id ? 'best' : ''}`}>
                                <span className="si-plan-name">{p.name}{p.id === featured.id && <em>{featuredLabel}</em>}</span>
                                <span className="si-plan-price">
                                    <strong>{formatINRShort(p.price)}</strong>
                                    <small>≈ {formatINRShort(Math.round(perMonth(p)))}/mo</small>
                                </span>
                            </Link>
                        ))}
                        <Link to={toPricing} state={pricingState} className="si-btn">
                            Enroll now <span aria-hidden="true">→</span>
                        </Link>
                        <Link to="/blog" className="si-link">Keep reading <span aria-hidden="true">→</span></Link>
                    </div>
                </div>
            </div>
        </aside>
    );
};

/* End-of-article, variant 7: a boarding pass for the investment journey; tap a fare to choose a plan */
export const TicketPromo = ({ subtitle = 'Simple, honest guides to building wealth.' }) => {
    const [planId, setPlanId] = useState(featured.id);
    const plan = PLANS.find((p) => p.id === planId) || featured;
    return (
        <aside className="tk" aria-label="Boarding pass: start your investment journey">
            <div className="tk-main">
                <div className="tk-top">
                    <span className="tk-kicker">Before you go · Boarding pass</span>
                    <span className="tk-class">{plan.name} class</span>
                </div>
                <h3 className="tk-title">Your <em>investment journey</em> starts here.</h3>
                <p className="tk-sub">{subtitle}</p>

                <div className="tk-route" aria-label="From guesswork to conviction">
                    <div><small>From</small><strong>Guesswork</strong></div>
                    <span className="tk-path" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M2 14l20-6-20-6 4 6-4 6zm4-6h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                    </span>
                    <div className="to"><small>To</small><strong>Conviction</strong></div>
                </div>

                <div className="tk-meta">
                    <div><small>Passenger</small><b>You</b></div>
                    <div><small>Guide</small><b>CA Yathesht Jain</b></div>
                    <div><small>Duration</small><b>{plan.duration}</b></div>
                </div>

                <div className="tk-fares" role="radiogroup" aria-label="Choose your fare">
                    {PLANS.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            role="radio"
                            aria-checked={p.id === planId}
                            className={`tk-fare ${p.id === planId ? 'on' : ''}`}
                            onClick={() => setPlanId(p.id)}
                        >
                            {p.id === featured.id && <span className="tk-best">{featuredLabel}</span>}
                            <span>{p.name}</span>
                            <strong>{formatINRShort(p.price)}</strong>
                            <small>≈ {formatINRShort(Math.round(perMonth(p)))}/mo</small>
                        </button>
                    ))}
                </div>

                <div className="tk-row">
                    <Link to={toPricing} state={pricingState} className="tk-btn">
                        Enroll now · {formatINRShort(plan.price)} <span aria-hidden="true">→</span>
                    </Link>
                    <Link to="/blog" className="tk-link">Keep reading <span aria-hidden="true">→</span></Link>
                </div>
            </div>

            <div className="tk-stub">
                <span className="tk-barcode" aria-hidden="true" />
                <span className="tk-stub-seat" aria-hidden="true"><span>Seat<b>1A</b></span><span>Gate<b>SEBI RA</b></span></span>
                <div className="tk-stub-id">
                    <span className="tk-stub-label">Your guide</span>
                    <span className="tk-stub-name">CA Yathesht Jain</span>
                    <span className="tk-stub-role">SEBI Registered Research Analyst</span>
                </div>
                <div className="tk-photo">
                    <span className="tk-photo-glow" aria-hidden="true" />
                    <img src="/blog/yathesht-desk-cutout.webp" alt="CA Yathesht Jain at his desk" loading="lazy" width="729" height="760" />
                </div>
            </div>
        </aside>
    );
};

/* Mid-article ad (no photo, no prices): "Spot the pattern" mini-game */
const QBULL = '#7fcab8';
const QBEAR = '#e8807f';
const QUIZ = [
    {
        answer: 'Hammer',
        level: { y: 116, label: 'SUPPORT', bull: true },
        prior: [[40, 55, 36, 60], [52, 68, 48, 72], [66, 82, 62, 86], [80, 96, 76, 100], [94, 108, 90, 112]],
        pattern: [104, 96, 94, 128],
        why: 'Long lower wick, small body up top: sellers pushed, buyers pushed back harder. At support, that hits different.',
    },
    {
        answer: 'Shooting star',
        level: { y: 30, label: 'RESISTANCE', bull: false },
        prior: [[110, 96, 114, 92], [98, 84, 102, 80], [86, 70, 90, 66], [72, 56, 76, 52], [58, 44, 62, 40]],
        pattern: [42, 48, 12, 50],
        why: 'Long upper wick, small body at the bottom: buyers tried, sellers slammed it down, right at resistance.',
    },
    {
        answer: 'Doji',
        level: null,
        prior: [[118, 104, 122, 100], [106, 92, 110, 88], [94, 80, 98, 76], [82, 68, 86, 64], [70, 58, 74, 54]],
        pattern: [50, 50, 32, 68],
        why: 'Open and close at the same price: bulls and bears tie. After a run-up, the trend may pause.',
    },
];
const CHOICES = ['Hammer', 'Doji', 'Shooting star'];

const QuizChart = ({ round }) => (
    <svg viewBox="0 0 240 140" className="qz-chart" role="img" aria-label="Mini candlestick chart; identify the highlighted candle">
        {round.level && (
            <g>
                <line x1="6" x2="234" y1={round.level.y} y2={round.level.y} stroke={round.level.bull ? QBULL : QBEAR} strokeDasharray="5 5" />
                <text x="8" y={round.level.y + (round.level.bull ? 14 : -6)} className={`qz-lvl ${round.level.bull ? 'bull' : 'bear'}`}>{round.level.label}</text>
            </g>
        )}
        {round.prior.map(([o, c, h, l], i) => {
            const col = c < o ? QBULL : QBEAR;
            const x = 30 + i * 30;
            return (
                <g key={i}>
                    <line x1={x} x2={x} y1={h} y2={l} stroke={col} strokeWidth="1.6" />
                    <rect x={x - 6} y={Math.min(o, c)} width="12" height={Math.max(2, Math.abs(c - o))} rx="2" fill={col} />
                </g>
            );
        })}
        {(() => {
            const [o, c, h, l] = round.pattern;
            const col = o === c ? '#e3eff2' : c < o ? QBULL : QBEAR;
            return (
                <g className="qz-focus">
                    <rect x="194" y={h - 8} width="32" height={l - h + 16} rx="8" fill="rgba(217,185,104,0.12)" stroke="#d9b968" strokeDasharray="3 3" />
                    <line x1="210" x2="210" y1={h} y2={l} stroke={col} strokeWidth="2" />
                    <rect x="203" y={Math.min(o, c) - (o === c ? 1.5 : 0)} width="14" height={Math.max(3, Math.abs(c - o))} rx="2" fill={col} />
                </g>
            );
        })()}
    </svg>
);

export const PatternQuizPromo = () => {
    const [idx, setIdx] = useState(0);
    const [pick, setPick] = useState(null);
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const round = QUIZ[idx];
    const right = pick === round.answer;

    const choose = (c) => {
        if (pick) return;
        setPick(c);
        if (c === round.answer) setScore((s) => s + 1);
    };
    const next = () => {
        if (idx === QUIZ.length - 1) { setDone(true); return; }
        setIdx(idx + 1);
        setPick(null);
    };
    const restart = () => { setIdx(0); setPick(null); setScore(0); setDone(false); };

    return (
        <aside className="qz" aria-label="Spot the pattern: a quick game">
            <div className="qz-head">
                <span className="qz-kicker">Quick game · Spot the pattern</span>
                <span className="qz-score">Score {score}/{QUIZ.length}</span>
            </div>
            {!done ? (
                <div className="qz-grid">
                    <div className="qz-board">
                        <span className="qz-round">Chart {idx + 1} of {QUIZ.length}</span>
                        <QuizChart round={round} />
                    </div>
                    <div className="qz-side">
                        <h3 className="qz-title">What's the <em>highlighted</em> candle?</h3>
                        <div className="qz-options" role="group" aria-label="Choose a pattern">
                            {CHOICES.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    className={`qz-opt ${pick && c === round.answer ? 'ok' : ''} ${pick === c && !right ? 'no' : ''}`}
                                    onClick={() => choose(c)}
                                    disabled={Boolean(pick)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        {pick && (
                            <div className={`qz-feedback ${right ? 'ok' : 'no'}`} aria-live="polite">
                                <strong>{right ? 'Nailed it! 🎯' : `Close! It's a ${round.answer.toLowerCase()}.`}</strong>
                                <span>{round.why}</span>
                                <button type="button" className="qz-next" onClick={next}>
                                    {idx === QUIZ.length - 1 ? 'See my score' : 'Next chart'} <span aria-hidden="true">→</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ) : (
                <div className="qz-done">
                    <span className="qz-big">{score}/{QUIZ.length}</span>
                    <h3 className="qz-title">{score === QUIZ.length ? 'Sharp eyes. 🔥' : score > 0 ? 'Getting there. 👀' : 'Charts take practice. 🙌'}</h3>
                    <p>Spotting the candle is step one. Our research does the rest: levels, volume and a stop-loss with every idea.</p>
                    <div className="qz-row">
                        <Link to={toPricing} state={pricingState} className="qz-cta">See research plans <span aria-hidden="true">→</span></Link>
                        <button type="button" className="qz-again" onClick={restart}>Play again</button>
                    </div>
                </div>
            )}
        </aside>
    );
};

/* End-of-article, variant 8: "research terminal" with photo, trade plan chart and an order ticket */
const TAPE = ['Trend: higher highs ✓', 'Hammer at support ✓', 'Volume spike ✓', 'Golden cross ✓', 'Stop-loss set ✓', 'Reward > risk ✓'];
const T_CANDLES = Array.from({ length: 11 }, (_, i) => {
    const base = 214 - i * 12 + (i % 3 === 2 ? 10 : 0);
    const down = i % 3 === 2;
    const body = 12 + ((i * 5) % 8);
    return { x: 196 + i * 22, o: down ? base - body : base, c: down ? base : base - body, h: base - body - 7, l: base + 7, down };
});

export const TerminalPromo = () => {
    const [planId, setPlanId] = useState(featured.id);
    const plan = PLANS.find((p) => p.id === planId) || featured;
    return (
        <aside className="tm-ad" aria-label="Research terminal: start your trading journey">
            <div className="tm-bar">
                <span className="tm-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="tm-name">YJ Research Terminal</span>
                <span className="tm-live"><i aria-hidden="true" />Live</span>
            </div>
            <div className="tm-tape" aria-hidden="true">
                <div className="tm-tape-track">
                    {[...TAPE, ...TAPE].map((t, i) => <span key={i}>{t}</span>)}
                </div>
            </div>

            <div className="tm-head">
                <span className="tm-kicker">Before you go</span>
                <h3 className="tm-title">Your <em>trading journey</em> starts here.</h3>
                <p className="tm-sub">Read the chart. Respect the stop-loss.</p>
            </div>

            <div className="tm-grid">
                <div className="tm-chart">
                    <svg viewBox="0 -130 460 520" preserveAspectRatio="xMaxYMid meet" role="img" aria-label="Illustrative trade plan: entry, stop-loss and target lines over a rising chart">
                        {[-60, 0, 60, 120, 180, 240, 300].map((y) => <line key={y} x1="0" x2="460" y1={y} y2={y} stroke="rgba(167,195,203,0.08)" />)}
                        <line x1="170" x2="452" y1="62" y2="62" stroke="#7fcab8" strokeDasharray="6 5" />
                        <line x1="170" x2="452" y1="150" y2="150" stroke="#d9b968" strokeDasharray="6 5" />
                        <line x1="170" x2="452" y1="180" y2="180" stroke="#e8807f" strokeDasharray="6 5" />
                        <rect x="380" y="62" width="72" height="88" fill="rgba(127,202,184,0.08)" />
                        <rect x="380" y="150" width="72" height="30" fill="rgba(232,128,127,0.1)" />
                        <text x="448" y="56" textAnchor="end" className="tm-lbl bull">TARGET</text>
                        <text x="448" y="144" textAnchor="end" className="tm-lbl gold">ENTRY</text>
                        <text x="448" y="196" textAnchor="end" className="tm-lbl bear">STOP-LOSS</text>
                        {T_CANDLES.map((c, i) => (
                            <g key={i} className="ta-candle" style={{ '--i': i }}>
                                <line x1={c.x} x2={c.x} y1={c.h} y2={c.l} stroke={c.down ? '#e8807f' : '#7fcab8'} strokeWidth="1.6" />
                                <rect x={c.x - 6} y={Math.min(c.o, c.c)} width="12" height={Math.abs(c.c - c.o)} rx="2" fill={c.down ? '#e8807f' : '#7fcab8'} />
                            </g>
                        ))}
                        <text x="448" y="278" textAnchor="end" className="tm-rr">RISK 1 · REWARD 3</text>
                    </svg>
                    <img src="/blog/yathesht-cutout.webp" alt="CA Yathesht Jain presenting a trade plan" className="tm-photo" loading="lazy" width="469" height="900" />
                    <span className="tm-caption">Illustrative trade plan</span>
                </div>

                <div className="tm-ticket">
                    <span className="tm-ticket-head">Order ticket</span>
                    <div className="tm-field"><span>Instrument</span><b>Research plan</b></div>
                    <div className="tm-plans" role="radiogroup" aria-label="Choose a plan">
                        {PLANS.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                role="radio"
                                aria-checked={p.id === planId}
                                className={`tm-plan ${p.id === planId ? 'on' : ''}`}
                                onClick={() => setPlanId(p.id)}
                            >
                                <span className="tm-radio" aria-hidden="true" />
                                <span className="tm-plan-name">{p.name}{p.id === featured.id && <em>{featuredLabel}</em>}</span>
                                <span className="tm-plan-price">{formatINRShort(p.price)}<small>≈ {formatINRShort(Math.round(perMonth(p)))}/mo</small></span>
                            </button>
                        ))}
                    </div>
                    <div className="tm-field"><span>Validity</span><b>{plan.duration}</b></div>
                    <Link to={toPricing} state={pricingState} className="tm-buy">
                        Place order · Enroll {formatINRShort(plan.price)} <span aria-hidden="true">→</span>
                    </Link>
                    <Link to="/blog" className="tm-link">Keep reading <span aria-hidden="true">→</span></Link>
                </div>
            </div>
        </aside>
    );
};
