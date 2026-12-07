import React from 'react';
import { PatternQuizPromo, TerminalPromo } from './PromoBanners';
import { Figure, Quote } from './ArticleParts';

const BULL = '#7fcab8';
const BEAR = '#e8807f';

/* ---------- Hero: candles climbing a trendline ---------- */
const HERO = Array.from({ length: 14 }, (_, i) => {
    const base = 150 - i * 8.2;
    const down = i === 2 || i === 5 || i === 9 || i === 11;
    const body = 10 + ((i * 7) % 9);
    const open = down ? base - body : base;
    const close = down ? base : base - body;
    return { x: 30 + i * 24, open, close, high: Math.min(open, close) - 6 - (i % 3) * 2, low: Math.max(open, close) + 6, down };
});

export const TechnicalBanner = () => (
    <div className="ba-banner ta-banner">
        <span className="ba-orb" aria-hidden="true" />
        <div className="ta-banner-grid">
            <div>
                <span className="ba-kicker">Technical analysis</span>
                <h3 className="ba-banner-title">Price tells a story.<br /><em className="ba-accent">Learn to read it.</em></h3>
                <p className="ba-banner-sub">Candles, levels and crowd psychology.</p>
            </div>
            <svg className="ta-hero" viewBox="0 0 380 190" role="img" aria-label="Candlesticks climbing along a rising trendline">
                {[40, 80, 120, 160].map((y) => <line key={y} x1="10" x2="370" y1={y} y2={y} stroke="rgba(167,195,203,0.12)" />)}
                <path className="ba-line" d="M14 176L370 44" pathLength="1" stroke={BULL} strokeWidth="1.6" strokeDasharray="6 6" fill="none" />
                {HERO.map((c, i) => (
                    <g key={i} className="ta-candle" style={{ '--i': i }}>
                        <line x1={c.x} x2={c.x} y1={c.high} y2={c.low} stroke={c.down ? BEAR : BULL} strokeWidth="1.6" />
                        <rect x={c.x - 6} y={Math.min(c.open, c.close)} width="12" height={Math.abs(c.close - c.open)} rx="2" fill={c.down ? BEAR : BULL} />
                    </g>
                ))}
                <text x="368" y="178" textAnchor="end" className="fa-lbl strong">TREND IS YOUR FRIEND</text>
            </svg>
        </div>
        <div className="ba-banner-foot">
            <span className="ba-sign">CA Yathesht Jain</span>
            <span>Read the chart, not the noise</span>
        </div>
    </div>
);

/* ---------- Candlestick 101 ---------- */
const AnatomyCandle = ({ bull }) => {
    const c = bull ? BULL : BEAR;
    const top = bull ? 'Close' : 'Open';
    const bot = bull ? 'Open' : 'Close';
    return (
        <svg viewBox="0 0 220 230" className="ta-anatomy" role="img" aria-label={`${bull ? 'Bullish' : 'Bearish'} candle: high, ${top.toLowerCase()}, ${bot.toLowerCase()}, low`}>
            <line x1="70" x2="70" y1="12" y2="208" stroke={c} strokeWidth="3" />
            <rect x="48" y="52" width="44" height="118" rx="3" fill={c} />
            {[['High', 12], [top, 52], [bot, 170], ['Low', 208]].map(([t, y]) => (
                <g key={t}>
                    <line x1="96" x2="124" y1={y} y2={y} stroke="rgba(167,195,203,0.5)" strokeDasharray="3 3" />
                    <text x="130" y={y + 4} className={`ta-lbl ${t === top || t === bot ? (bull ? 'bull' : 'bear') : ''}`}>{t.toUpperCase()}</text>
                </g>
            ))}
            {bull && <><text x="20" y="34" className="ta-note">wick</text><text x="14" y="115" className="ta-note">body</text></>}
        </svg>
    );
};

const CandleAnatomy = () => (
    <div className="ba-card">
        <span className="ba-kicker">Candlestick 101</span>
        <h3 className="ba-card-title">One candle. Four prices. One battle.</h3>
        <div className="ta-pair">
            <div><AnatomyCandle bull /><span className="ta-tag bull">Bullish: closed higher</span></div>
            <div><AnatomyCandle /><span className="ta-tag bear">Bearish: closed lower</span></div>
        </div>
    </div>
);

/* ---------- Six patterns ---------- */
const C = ({ x, o, c, h, l, w = 14 }) => {
    const col = c < o ? BULL : BEAR; // svg y grows downward: close above open = bullish
    return (
        <g>
            <line x1={x} x2={x} y1={h} y2={l} stroke={col} strokeWidth="2" />
            <rect x={x - w / 2} y={Math.min(o, c)} width={w} height={Math.max(2, Math.abs(c - o))} rx="2" fill={col} />
        </g>
    );
};
const PATTERNS = [
    ['Marubozu', 'Bullish', 'No wicks, all buyers. Pure power.', <C key="m" x={20} o={82} c={8} h={8} l={82} />],
    ['Doji', 'Indecision', 'Bulls and bears tie. A trend may pause.', <g key="d"><line x1="20" x2="20" y1="8" y2="82" stroke="#a7c3cb" strokeWidth="2" /><line x1="12" x2="28" y1="45" y2="45" stroke="#a7c3cb" strokeWidth="3" /></g>],
    ['Hammer', 'Bullish', 'Sellers pushed, buyers pushed back harder.', <C key="h" x={20} o={26} c={10} h={8} l={82} />],
    ['Shooting star', 'Bearish', 'Buyers tried, sellers slammed it down.', <C key="s" x={20} o={66} c={82} h={8} l={84} />],
    ['Bull engulfing', 'Bullish', 'Buyers swallow the last candle whole.', <g key="be"><C x={11} o={34} c={54} h={28} l={60} w={10} /><C x={29} o={70} c={14} h={8} l={78} /></g>],
    ['Bear engulfing', 'Bearish', 'Sellers take over in one big candle.', <g key="se"><C x={11} o={56} c={36} h={30} l={62} w={10} /><C x={29} o={14} c={72} h={8} l={80} /></g>],
];

const SixPatterns = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Patterns worth knowing</span>
        <h3 className="ba-card-title">Six candles every trader should recognise.</h3>
        <div className="ta-patterns">
            {PATTERNS.map(([name, bias, text, svg]) => (
                <div key={name} className="ta-pattern">
                    <svg viewBox="0 0 40 90" aria-hidden="true">{svg}</svg>
                    <div>
                        <strong>{name}</strong>
                        <span className={`ta-bias ${bias.toLowerCase()}`}>{bias}</span>
                        <p>{text}</p>
                    </div>
                </div>
            ))}
        </div>
        <p className="ba-note">Context is everything: the same candle means more at support or resistance.</p>
    </div>
);

/* ---------- Support, resistance, breakout ---------- */
const SR_PATH = 'M20 140 L70 60 L120 180 L170 60 L220 180 L270 60 L320 180 L410 62 L470 40 L520 62 L590 12';

const SupportResistance = () => (
    <div className="ba-card">
        <span className="ba-kicker">Support and resistance</span>
        <h3 className="ba-card-title">The floor, the ceiling, and the breakout.</h3>
        <svg className="ba-svg" viewBox="0 0 620 230" role="img" aria-label="Price bounces between support and resistance, breaks out, then retests the old ceiling as a new floor">
            <line x1="10" x2="610" y1="62" y2="62" stroke={BEAR} strokeWidth="1.6" strokeDasharray="7 6" />
            <line x1="10" x2="610" y1="180" y2="180" stroke={BULL} strokeWidth="1.6" strokeDasharray="7 6" />
            <text x="12" y="50" className="ta-lbl bear">RESISTANCE · SELLERS WAIT HERE</text>
            <text x="12" y="204" className="ta-lbl bull">SUPPORT · BUYERS STEP IN</text>
            <path className="ba-line" d={SR_PATH} pathLength="1" fill="none" stroke="#e3eff2" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="398" cy="62" r="9" fill="rgba(127,202,184,0.25)" stroke={BULL} />
            <circle cx="520" cy="62" r="9" fill="rgba(127,202,184,0.25)" stroke={BULL} />
            <text x="398" y="38" textAnchor="middle" className="ta-lbl bull">BREAKOUT</text>
            <text x="520" y="88" textAnchor="middle" className="ta-lbl bull">RETEST</text>
            <text x="520" y="104" textAnchor="middle" className="ta-note">old ceiling, new floor</text>
        </svg>
        <p className="ba-note">Illustrative chart. The more times a level holds, the stronger it is.</p>
    </div>
);

/* ---------- Golden cross (moving averages computed from the series) ---------- */
const N = 64;
const PRICE = Array.from({ length: N }, (_, i) => {
    const trend = i < 26 ? 100 - 0.45 * i : 88.3 + 0.95 * (i - 26);
    return trend + 2.4 * Math.sin(i * 0.9) + 1.5 * Math.sin(i * 2.3 + 1);
});
const ma = (w) => PRICE.map((_, i) => (i < w - 1 ? null : PRICE.slice(i - w + 1, i + 1).reduce((a, b) => a + b, 0) / w));
const FAST = ma(6);
const SLOW = ma(18);
const CROSS = FAST.findIndex((f, i) => i > 20 && SLOW[i] != null && SLOW[i - 1] != null && FAST[i - 1] <= SLOW[i - 1] && f > SLOW[i]);
const lo = Math.min(...PRICE) - 3, hi = Math.max(...PRICE) + 3;
const gx = (i) => 20 + (i / (N - 1)) * 580;
const gy = (v) => 190 - ((v - lo) / (hi - lo)) * 170;
const line = (arr) => arr.map((v, i) => (v == null ? '' : `${arr[i - 1] == null ? 'M' : 'L'}${gx(i).toFixed(1)},${gy(v).toFixed(1)}`)).join(' ');

const GoldenCross = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Moving averages</span>
        <h3 className="ba-card-title">The golden cross: when fast beats slow.</h3>
        <div className="ta-legend"><span><i className="p" />Price</span><span><i className="f" />Fast MA</span><span><i className="s" />Slow MA</span></div>
        <svg className="ba-svg" viewBox="0 0 620 230" role="img" aria-label="Price with a fast and a slow moving average; the fast average crosses above the slow one: a golden cross">
            <path d={line(PRICE)} fill="none" stroke="rgba(167,195,203,0.55)" strokeWidth="1.4" />
            <path className="ba-line slow" d={line(SLOW)} pathLength="1" fill="none" stroke="#d9b968" strokeWidth="3" />
            <path className="ba-line" d={line(FAST)} pathLength="1" fill="none" stroke={BULL} strokeWidth="3" />
            {CROSS > 0 && (
                <g>
                    <circle cx={gx(CROSS)} cy={gy(FAST[CROSS])} r="11" fill="rgba(127,202,184,0.25)" stroke={BULL} />
                    <line x1={gx(CROSS)} x2={gx(CROSS)} y1={gy(FAST[CROSS]) + 12} y2="212" stroke={BULL} />
                    <text x={gx(CROSS)} y="226" textAnchor="middle" className="ta-lbl bull">GOLDEN CROSS</text>
                </g>
            )}
        </svg>
        <p className="ba-note">Illustrative. A death cross is the opposite: fast drops below slow.</p>
    </div>
);

/* ---------- Article ---------- */
const TechnicalAnalysisArticle = () => (
    <>
        <Figure caption="Technical analysis"><TechnicalBanner /></Figure>

        <p className="ba-lead">
            Fundamental analysis asks <strong><em>what</em></strong> to buy. Technical analysis asks <strong><em>when</em></strong>. <span className="ba-emoji" aria-hidden="true">⏱️</span>
        </p>
        <p>
            Technical analysis (TA) is the art of reading <strong>price and volume charts</strong> to spot what the
            crowd is likely to do next. No balance sheets. No annual reports. Just the chart, and the human psychology
            hiding inside it. It works on stocks, indices, commodities and currencies, on any time frame from minutes
            to months.
        </p>
        <p>The whole game rests on three beliefs:</p>
        <ol className="mf-steps">
            <li><strong>The market discounts everything.</strong> News, earnings, rumours: it's all already in the price.</li>
            <li><strong>Prices move in trends.</strong> Up, down or sideways, and a trend tends to keep going until something breaks it.</li>
            <li><strong>History repeats.</strong> Fear and greed don't change, so the same patterns keep showing up.</li>
        </ol>
        <Quote>The chart is a mood ring for millions of traders.</Quote>

        <h2><span className="ba-num">1.</span> Candlesticks: the alphabet of charts <span className="ba-emoji" aria-hidden="true">🕯️</span></h2>
        <p>
            Every chart you'll ever read is built from candles. Each one packs four prices into a single shape: where
            the price <strong>opened</strong>, the <strong>high</strong>, the <strong>low</strong> and where it <strong>closed</strong>.
        </p>
        <Figure caption="Anatomy of a candlestick"><CandleAnatomy /></Figure>
        <p>
            Green (or hollow) means it closed higher than it opened. Red means it closed lower. The <strong>body</strong> shows
            who won. The <strong>wicks</strong> show how hard the loser fought.
        </p>
        <Quote>Every candle is one round of bulls vs bears.</Quote>

        <h2><span className="ba-num">2.</span> Candle patterns: the plot twists <span className="ba-emoji" aria-hidden="true">🎬</span></h2>
        <p>Some candle shapes show up right before the market changes its mind. Learn these six and you'll spot half the drama on any chart:</p>
        <Figure caption="Six candlestick patterns"><SixPatterns /></Figure>
        <p>One rule though: a pattern on its own means little. A hammer right at a strong support level? <em>That</em> hits different.</p>
        <Quote>Patterns aren't promises. They're probabilities.</Quote>

        <PatternQuizPromo />

        <h2><span className="ba-num">3.</span> Support and resistance: the floor and the ceiling <span className="ba-emoji" aria-hidden="true">🏠</span></h2>
        <p>
            <strong>Support</strong> is a price level where buyers keep stepping in, so the price bounces up. <strong>Resistance</strong> is
            where sellers keep showing up, so the price gets pushed down. Price ping-pongs between them, until it doesn't.
        </p>
        <Figure caption="Support, resistance and a breakout, illustrative"><SupportResistance /></Figure>
        <p>
            When price smashes through resistance (ideally on big volume), that's a <strong>breakout</strong>. And here's the
            fun part: the old ceiling often becomes the new floor.
        </p>
        <Quote>Old ceilings become new floors.</Quote>

        <h2><span className="ba-num">4.</span> Volume: the lie detector <span className="ba-emoji" aria-hidden="true">🕵️</span></h2>
        <p>Price tells you <em>what</em> happened. Volume tells you <em>how much people meant it</em>.</p>
        <ul className="ba-list">
            <li><strong>Price up + high volume:</strong> real buying. The move has backup. <span className="ba-emoji" aria-hidden="true">✅</span></li>
            <li><strong>Price up + low volume:</strong> kinda sus. Not many people believe it. <span className="ba-emoji" aria-hidden="true">🤨</span></li>
            <li><strong>Breakout + volume spike:</strong> the crowd is in. Breakouts without volume often fail.</li>
        </ul>
        <p>Always check volume before you trust a pattern or a breakout.</p>
        <Quote>Price is the headline. Volume is the fact-check.</Quote>

        <h2><span className="ba-num">5.</span> Moving averages and indicators: your sidekicks <span className="ba-emoji" aria-hidden="true">🦸</span></h2>
        <p>
            Raw price is noisy. A <strong>moving average (MA)</strong> smooths it out by averaging the last few days, so you can
            actually see the trend. Use a fast one (say, 20 days) and a slow one (say, 50 or 200 days), and watch what
            happens when they cross:
        </p>
        <Figure caption="Moving average crossover, illustrative"><GoldenCross /></Figure>
        <p>A few more sidekicks worth knowing:</p>
        <ul className="ba-list">
            <li><strong>RSI:</strong> a 0 to 100 meter. Above 70 = overbought (maybe too hot). Below 30 = oversold (maybe too cold). <span className="ba-emoji" aria-hidden="true">🌡️</span></li>
            <li><strong>MACD:</strong> tracks momentum. Is the trend speeding up or running out of gas?</li>
            <li><strong>Bollinger Bands:</strong> a stretchy channel around price. Tight bands often come right before a big move.</li>
        </ul>
        <p>Indicators confirm. They don't predict. Use them to back up what the chart is already telling you.</p>
        <Quote>Indicators are the hype squad, not the main character.</Quote>

        <h2><span className="ba-num">6.</span> Put it together: a 5-step routine <span className="ba-emoji" aria-hidden="true">🧾</span></h2>
        <p>TA isn't about one magic signal. It's about stacking clues before you hit buy:</p>
        <ol className="mf-steps">
            <li><strong>Spot the trend.</strong> Higher highs and higher lows? Or the opposite?</li>
            <li><strong>Mark support and resistance.</strong> Know where the floor and ceiling are.</li>
            <li><strong>Find a pattern</strong> near those levels. A hammer at support hits different.</li>
            <li><strong>Confirm it</strong> with volume, a moving average or RSI.</li>
            <li><strong>Plan the exit first.</strong> Set your stop-loss and target <em>before</em> entering, and only take trades where the potential reward is clearly bigger than the risk.</li>
        </ol>
        <p>The more boxes a trade ticks, the higher your odds. If it ticks one box, it's a guess.</p>
        <Quote>No stop-loss, no trade. Simple as that.</Quote>

        <h2>TL;DR, screenshot this <span className="ba-emoji" aria-hidden="true">📸</span></h2>
        <ul className="ba-takeaways">
            <li><mark className="ba-mark">FA tells you what to buy. TA tells you when.</mark></li>
            <li>Every candle = open, high, low, close. Body shows who won.</li>
            <li>Learn six patterns: marubozu, doji, hammer, shooting star and the two engulfings.</li>
            <li>Support is the floor, resistance is the ceiling. Breakouts flip them.</li>
            <li>Volume confirms. No volume, no trust.</li>
            <li>MAs show the trend. RSI shows the heat. Indicators confirm, they don't predict.</li>
            <li>Plan the exit before the entry. No stop-loss, no trade.</li>
        </ul>

        <TerminalPromo />

        <p className="ba-disclaimer">
            This article is for education only and is not investment or trading advice. Trading involves risk of loss.
        </p>
    </>
);

export default TechnicalAnalysisArticle;
