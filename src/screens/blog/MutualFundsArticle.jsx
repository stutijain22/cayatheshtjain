import React from 'react';
import { TicketPromo } from './PromoBanners';
import { Figure, Quote } from './ArticleParts';

/* ---------- Hero: millions of investors around one fund ---------- */
const RINGS = [
    { r: 62, n: 16 },
    { r: 84, n: 22 },
    { r: 106, n: 28 },
    { r: 128, n: 34 },
];
const CX = 150, CY = 150;

export const MutualFundBanner = () => (
    <div className="ba-banner mf-banner">
        <span className="ba-orb" aria-hidden="true" />
        <div className="mf-banner-grid">
            <div>
                <span className="ba-kicker">Mutual funds 101</span>
                <h3 className="ba-banner-title">Pool the money.<br /><em className="ba-accent">Hire a pro.</em></h3>
                <p className="ba-banner-sub">That's a mutual fund. Literally.</p>
            </div>
            <div className="mf-pool">
                <svg viewBox="0 0 300 300" role="img" aria-label="Millions of investor dots around one fund managed by one pro">
                    {[0, 45, 90, 135].map((a) => (
                        <line key={a} x1={CX + 150 * Math.cos((a * Math.PI) / 180)} y1={CY + 150 * Math.sin((a * Math.PI) / 180)}
                            x2={CX - 150 * Math.cos((a * Math.PI) / 180)} y2={CY - 150 * Math.sin((a * Math.PI) / 180)}
                            stroke="rgba(127,202,184,0.12)" />
                    ))}
                    {RINGS.map((ring, ri) => Array.from({ length: ring.n }, (_, i) => {
                        const t = (i / ring.n) * Math.PI * 2 + ri * 0.2;
                        return (
                            <circle key={`${ri}-${i}`} className="mf-dot" style={{ '--d': `${(ri * 0.25 + i * 0.02).toFixed(2)}s` }}
                                cx={CX + ring.r * Math.cos(t)} cy={CY + ring.r * Math.sin(t)} r={3.6 - ri * 0.5}
                                fill={ri === 0 ? '#7fcab8' : `rgba(127,202,184,${0.85 - ri * 0.17})`} />
                        );
                    }))}
                    <circle cx={CX} cy={CY} r="42" fill="#7fcab8" />
                    <text x={CX} y={CY - 2} textAnchor="middle" className="mf-fund">FUND</text>
                    <text x={CX} y={CY + 14} textAnchor="middle" className="mf-pro">ONE PRO</text>
                    {/* you */}
                    <circle cx={CX - 106 * Math.cos(0.75)} cy={CY - 106 * Math.sin(0.75)} r="11" fill="none" stroke="#f2b8b8" strokeWidth="1.5" />
                    <circle cx={CX - 106 * Math.cos(0.75)} cy={CY - 106 * Math.sin(0.75)} r="6" fill="#f2b8b8" />
                    <path d={`M${CX - 106 * Math.cos(0.75) - 10} ${CY - 106 * Math.sin(0.75) - 9}l-24 -16`} stroke="#f2b8b8" strokeWidth="1.5" />
                    <text x={CX - 106 * Math.cos(0.75) - 38} y={CY - 106 * Math.sin(0.75) - 30} textAnchor="middle" className="mf-you">YOU</text>
                </svg>
                <span className="mf-pool-cap">Millions of investors, one pool</span>
            </div>
        </div>
        <div className="ba-banner-foot">
            <span className="ba-sign">CA Yathesht Jain</span>
            <span>Know who manages your money</span>
        </div>
    </div>
);

/* ---------- By the numbers (AMFI, October 2026) ---------- */
const STATS = [
    ['₹83.4L Cr', 'Total money managed (AUM)'],
    ['₹32,160 Cr', 'Invested via SIP in one month'],
    ['~10 Cr', 'SIP accounts contributing'],
    ['28.8 Cr', 'Investor folios'],
];

const ByTheNumbers = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">By the numbers</span>
        <h3 className="ba-card-title">India is all in on mutual funds.</h3>
        <div className="mf-stats">
            {STATS.map(([v, l], i) => (
                <div key={l} className="mf-stat" style={{ '--i': i }}>
                    <strong>{v}</strong>
                    <span>{l}</span>
                </div>
            ))}
        </div>
        <p className="ba-note">Source: AMFI monthly data, October 2026.</p>
    </div>
);

/* ---------- Units and NAV (computed) ---------- */
const FUND_CR = 100;
const UNITS_CR = 10;
const NAV = FUND_CR / UNITS_CR;
const INVEST = 5000;

const UnitsAndNav = () => {
    const slices = 8;
    const arc = (k) => {
        const a0 = -Math.PI / 2 + (k * 2 * Math.PI) / slices;
        const a1 = a0 + (2 * Math.PI) / slices;
        const p = (a) => `${100 + 86 * Math.cos(a)} ${100 + 86 * Math.sin(a)}`;
        return `M100 100 L${p(a0)} A86 86 0 0 1 ${p(a1)} Z`;
    };
    return (
        <div className="ba-card">
            <span className="ba-kicker">Units and NAV</span>
            <h3 className="ba-card-title">Your slice of the pie has a price tag.</h3>
            <div className="mf-nav">
                <figure className="mf-pie">
                    <span className="mf-pie-lbl top">Your units</span>
                    <svg viewBox="0 0 200 200" aria-hidden="true">
                        {Array.from({ length: slices }, (_, k) => (
                            <path key={k} d={arc(k)} className={k === 0 ? 'mine' : ''} />
                        ))}
                    </svg>
                    <span className="mf-pie-lbl">The whole fund</span>
                </figure>
                <div className="mf-table">
                    <div className="mf-formula">NAV = (Assets − Liabilities) ÷ Units</div>
                    <div className="mf-row"><span>Fund value</span><b>₹{FUND_CR} crore</b></div>
                    <div className="mf-row"><span>Units issued</span><b>{UNITS_CR} crore</b></div>
                    <div className="mf-row hi"><span>NAV per unit</span><b>₹{NAV}</b></div>
                    <div className="mf-row"><span>You invest ₹{INVEST.toLocaleString('en-IN')}</span><b>You get {INVEST / NAV} units</b></div>
                </div>
            </div>
        </div>
    );
};

/* ---------- Pick your fighter ---------- */
const FUNDS = [
    ['Debt funds', 'Lend to govts and firms, earn interest', 'Short-term goals', 1],
    ['Hybrid funds', 'A mix of debt and equity', 'First-timers', 2],
    ['Index funds', 'Copy an index like Nifty 50, low cost', 'Hands-off investors', 3],
    ['Equity funds', 'A pro picks stocks to beat the market', 'Goals 5+ years away', 4],
];

const FundTypes = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Pick your fighter</span>
        <h3 className="ba-card-title">Four kinds of funds, from calm to bold.</h3>
        <div className="mf-funds">
            {FUNDS.map(([name, what, best, risk]) => (
                <div key={name} className="mf-fund-card">
                    <strong>{name}</strong>
                    <p>{what}</p>
                    <span className="mf-k">Best for</span>
                    <span className="mf-v">{best}</span>
                    <span className="mf-k">Risk</span>
                    <span className="mf-risk">{[1, 2, 3, 4].map((i) => <i key={i} className={i <= risk ? 'on' : ''} />)}</span>
                </div>
            ))}
        </div>
        <p className="ba-note">Simplified. Risk varies within each category too.</p>
    </div>
);

/* ---------- Structure of a mutual fund ---------- */
const Structure = () => (
    <div className="ba-card">
        <span className="ba-kicker">Inside a mutual fund</span>
        <h3 className="ba-card-title">Who does what with your money.</h3>
        <div className="mf-org">
            <div className="mf-band"><b>SEBI</b> The referee. Licenses and rules everyone below.</div>
            <div className="mf-org-row">
                <div className="mf-box"><strong>Sponsor</strong><span>Promoter, holds the licence</span></div>
                <span className="mf-arrow" aria-hidden="true" />
                <div className="mf-box"><strong>Trustees</strong><span>The investors' watchdog</span></div>
                <span className="mf-arrow" aria-hidden="true" />
                <div className="mf-box amc"><strong>AMC</strong><span>CIO, fund managers, analysts</span></div>
            </div>
            <div className="mf-org-row lower">
                <p className="mf-org-note">The AMC hires the custodian and the RTA as service providers.</p>
                <div className="mf-box"><strong>Custodian</strong><span>The vault for the shares</span></div>
                <div className="mf-box"><strong>RTA</strong><span>Folios, units, paperwork</span></div>
            </div>
            <div className="mf-band you"><b>You</b> Own units of the fund, protected by everyone above.</div>
        </div>
    </div>
);

/* ---------- Direct vs regular (computed, monthly SIP) ---------- */
const SIP = 10000, YEARS = 20, GROSS = 0.12;
const fv = (annual) => {
    const i = Math.pow(1 + annual, 1 / 12) - 1;
    const n = YEARS * 12;
    return SIP * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
};
const lakh = (v) => `₹${(v / 1e5).toFixed(1)} lakh`;
const DIRECT = fv(GROSS - 0.005);
const REGULAR = fv(GROSS - 0.015);

const DirectVsRegular = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">The quiet fee</span>
        <h3 className="ba-card-title">Same fund. Same returns. Lakhs apart.</h3>
        <p className="ba-card-sub">₹10,000 a month for 20 years, fund earns 12% a year before fees</p>
        <div className="mf-dr">
            {[['Direct plan', '0.5% yearly fee', DIRECT, true], ['Regular plan', '1.5% yearly fee', REGULAR, false]].map(([n, f, v, d]) => (
                <div key={n} className={`mf-dr-row ${d ? 'direct' : ''}`}>
                    <span className="mf-dr-name">{n}<small>{f}</small></span>
                    <div className="mf-dr-track"><span style={{ width: `${(v / DIRECT) * 86}%` }} /><b>{lakh(v)}</b></div>
                </div>
            ))}
        </div>
        <p className="mf-gap">That 1% gap costs you about {lakh(DIRECT - REGULAR)}.</p>
        <p className="ba-note">Illustrative. Assumes a constant return and the fees shown.</p>
    </div>
);

/* ---------- Article ---------- */
const MutualFundsArticle = () => (
    <>
        <Figure caption="How a mutual fund works"><MutualFundBanner /></Figure>

        <p className="ba-lead">No time to research stocks? Same. <span className="ba-emoji" aria-hidden="true">😮‍💨</span></p>
        <p>
            That's literally why mutual funds exist. Millions of people <strong>pool their money</strong>, and a
            professional <strong>fund manager</strong> invests it for all of them. You get units of the fund. The pro
            does the homework.
        </p>
        <p>Simple idea. But who exactly is touching your money behind the scenes? Let's open the box.</p>
        <p>And you're in very good company. <span className="ba-emoji" aria-hidden="true">👀</span></p>
        <Figure caption="AMFI data, October 2026"><ByTheNumbers /></Figure>
        <p>That's not a trend. That's a whole country quietly building wealth, one SIP at a time (AMFI data, October 2026).</p>

        <h2><span className="ba-num">1.</span> What a fund manager actually does <span className="ba-emoji" aria-hidden="true">👔</span></h2>
        <p>Spoiler: it's not just "buy stocks, vibe." Their full job description:</p>
        <ol className="mf-steps">
            <li><strong>Research</strong> companies, endlessly</li>
            <li>Build a clear <strong>reason to own</strong> each stock</li>
            <li>Decide <strong>how much</strong> to put in each one</li>
            <li>Put it all together into a <strong>portfolio</strong></li>
            <li><strong>Track</strong> every stock and the whole portfolio</li>
            <li>Measure <strong>returns and risk</strong>, regularly</li>
            <li><strong>Report</strong> back to investors</li>
        </ol>
        <p>That's a full-time job. A mutual fund lets you outsource all of it.</p>
        <Quote>You bring the money. They bring the homework.</Quote>

        <h2><span className="ba-num">2.</span> The bakery vs the biscuit brand <span className="ba-emoji" aria-hidden="true">🍪</span></h2>
        <p>Your neighbourhood bakery makes amazing cookies. But only for your street, and every batch is a little different.</p>
        <p>A big biscuit brand makes the <em>same</em> biscuit, same taste and same size, in every kirana store across India.</p>
        <p>
            A personal money manager is the bakery. A <strong>mutual fund is the biscuit brand</strong>: one standard,
            professionally managed product, served to millions of investors at once.
        </p>
        <Quote>One recipe. Millions of plates. That's scale.</Quote>

        <h2><span className="ba-num">3.</span> Units and NAV: your slice of the pie <span className="ba-emoji" aria-hidden="true">🍕</span></h2>
        <p>
            When you invest, you don't own the stocks directly. You buy <strong>units</strong> of the fund. Each unit
            has a price called the <strong>NAV (Net Asset Value)</strong>, calculated once a day after the market closes.
        </p>
        <Figure caption="Units and NAV, illustrative"><UnitsAndNav /></Figure>
        <p>
            NAV goes up when the stuff inside the fund gets more valuable. That's your profit. And no, a fund with a
            ₹10 NAV is not "cheaper" than one at ₹500. Only the growth matters.
        </p>
        <Quote>You don't buy the stocks. You buy a slice of the pie.</Quote>

        <h2><span className="ba-num">4.</span> Not all funds are built the same <span className="ba-emoji" aria-hidden="true">🧩</span></h2>
        <p>Different funds, different jobs. Here's the starter pack:</p>
        <Figure caption="Types of mutual funds"><FundTypes /></Figure>
        <Quote>Match the fund to your goal, not to the hype.</Quote>

        <h2><span className="ba-num">5.</span> Who's who inside a mutual fund <span className="ba-emoji" aria-hidden="true">🏢</span></h2>
        <p>A mutual fund isn't one company. It's a whole squad, and every member has a job. Here's the lineup:</p>
        <Figure caption="Structure of a mutual fund"><Structure /></Figure>
        <p>
            The <strong>AMC (Asset Management Company)</strong> is the main character. It's where the fund managers sit
            and where the actual investing happens. Everyone else either sets it up, watches over it or supports it.
        </p>
        <Quote>The AMC drives. The trustees watch. SEBI holds the rulebook.</Quote>

        <h2><span className="ba-num">6.</span> Direct vs regular: the 1% that costs lakhs <span className="ba-emoji" aria-hidden="true">💸</span></h2>
        <p>
            Every fund charges a yearly fee called the <strong>expense ratio</strong>. And every fund comes in two
            versions. <strong>Regular plans</strong> pay a commission to a distributor. <strong>Direct plans</strong> don't,
            so they're cheaper, often by 0.5% to 1% a year.
        </p>
        <p>Sounds tiny. Watch what it does over 20 years:</p>
        <Figure caption="Direct vs regular plan, illustrative"><DirectVsRegular /></Figure>
        <Quote>Fees are quiet. Compounding makes them loud.</Quote>

        <h2><span className="ba-num">7.</span> Before you invest: the 2+1 checklist <span className="ba-emoji" aria-hidden="true">✅</span></h2>
        <p>You don't need to memorise the org chart. Before you invest, just ask:</p>
        <ul className="ba-list">
            <li>
                <strong>Who's the sponsor?</strong> A credible, well-known group means a credible AMC. For example, Aditya
                Birla Sun Life AMC is backed by Aditya Birla Capital and Canada's Sun Life.
            </li>
            <li>
                <strong>Who's the fund manager?</strong> Check their experience and track record. They're the one actually
                making the calls with your money.
            </li>
        </ul>
        <p>
            Bonus check: if you're investing on your own, pick the direct plan. Lower fee, more money compounding for
            you. Three checks, five minutes, way more peace of mind.
        </p>
        <Quote>Know who's behind the fund before you put money in front of it.</Quote>

        <h2>TL;DR, screenshot this <span className="ba-emoji" aria-hidden="true">📸</span></h2>
        <ul className="ba-takeaways">
            <li><mark className="ba-mark">A mutual fund = your money + other people's money + a pro managing it all.</mark></li>
            <li>You buy units. Their price is the NAV, set once a day.</li>
            <li>A low NAV isn't "cheap". Only growth matters.</li>
            <li>Debt for calm, equity for growth, index for low cost, hybrid for balance.</li>
            <li>The AMC runs the show, trustees watch it, SEBI writes the rules.</li>
            <li>A 1% fee gap can quietly cost you lakhs. Go direct if you can.</li>
            <li>Before investing: check the sponsor, the fund manager and the plan type.</li>
        </ul>

        <TicketPromo subtitle="Know who's managing your money. Then let it work." />

        <p className="ba-disclaimer">
            This article is for education only and is not investment advice. Mutual fund investments are subject to
            market risks.
        </p>
    </>
);

export default MutualFundsArticle;
