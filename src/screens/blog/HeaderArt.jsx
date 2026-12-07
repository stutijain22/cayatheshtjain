import React from 'react';

// Line-art illustrations for the right side of an article header.
// Strokes draw themselves on load (see .ha-* in BlogArticle.css).

const d = (i) => ({ style: { animationDelay: `${0.15 + i * 0.18}s` } });

/* Fundamental analysis: report under a magnifier, creator vs destroyer arrows */
export const FundamentalArt = () => (
    <svg className="ha" viewBox="0 0 320 260" role="img" aria-label="Line art: a company report examined under a magnifying glass, with a rising and a falling arrow">
        {/* report sheet */}
        <rect className="ha-draw" pathLength="1" x="38" y="34" width="150" height="196" rx="12" {...d(0)} />
        <path className="ha-draw" pathLength="1" d="M58 62h70M58 78h104" {...d(1)} />
        <path className="ha-draw thin" pathLength="1" d="M58 102h104M58 116h88M58 130h96" {...d(2)} />
        {/* mini bar chart on the sheet */}
        <path className="ha-draw" pathLength="1" d="M62 206v-22M80 206v-34M98 206v-28M116 206v-46" {...d(3)} />
        <path className="ha-draw thin" pathLength="1" d="M56 210h70" {...d(3)} />
        {/* magnifier with a growth curve inside */}
        <circle className="ha-draw gold" pathLength="1" cx="196" cy="150" r="52" {...d(4)} />
        <circle className="ha-draw thin" pathLength="1" cx="196" cy="150" r="44" {...d(4)} />
        <path className="ha-draw gold" pathLength="1" d="M233 188l42 42" strokeWidth="7" {...d(5)} />
        <path className="ha-draw accent" pathLength="1" d="M164 170c12-2 18-10 26-16s14-4 20-14 10-14 18-16" {...d(6)} />
        <circle className="ha-dot" cx="228" cy="124" r="4" {...d(7)} />
        {/* wealth creator (up) and wealth destroyer (down) */}
        <path className="ha-draw accent" pathLength="1" d="M226 70l22-18 14 10 30-30M276 32h16v16" {...d(7)} />
        <path className="ha-draw bad" pathLength="1" d="M252 236l16-10 10 8 24-18M290 214h12v12" {...d(8)} />
        {/* sparkles */}
        <path className="ha-draw thin gold" pathLength="1" d="M292 96v12M286 102h12M22 100v10M17 105h10" {...d(9)} />
    </svg>
);

/* Asset classes: the four classes on a rising staircase, from calm to bold */
export const AssetClassesArt = () => (
    <svg className="ha" viewBox="0 0 320 260" role="img" aria-label="Line art: fixed income, gold, real estate and equity standing on rising steps">
        {/* staircase: more risk, more return */}
        <path className="ha-draw thin gold" pathLength="1" d="M6 232H84V182H160V132H236V82H314" {...d(0)} />
        {/* fixed income: coin stack */}
        <g transform="translate(16 188)">
            <ellipse className="ha-draw" pathLength="1" cx="30" cy="8" rx="26" ry="8" {...d(1)} />
            <path className="ha-draw" pathLength="1" d="M4 8v12c0 4.5 11.6 8 26 8s26-3.5 26-8V8M4 20v12c0 4.5 11.6 8 26 8s26-3.5 26-8V20" {...d(1)} />
        </g>
        {/* gold: bars */}
        <g transform="translate(96 136)">
            <path className="ha-draw gold" pathLength="1" d="M15 0h26l6 18H9zM2 22h52l7 22H-5z" {...d(2)} />
        </g>
        {/* real estate: house */}
        <g transform="translate(168 70)">
            <path className="ha-draw" pathLength="1" d="M0 28L30 4l30 24M8 24v36h44V24M24 60V44h12v16" {...d(3)} />
        </g>
        {/* equity: rising chart */}
        <g transform="translate(246 30)">
            <path className="ha-draw accent" pathLength="1" d="M0 44l18-14 12 9 26-27M42 12h14v14" {...d(4)} />
        </g>
        {/* step markers */}
        <circle className="ha-dot" cx="84" cy="232" r="3.5" {...d(5)} />
        <circle className="ha-dot" cx="160" cy="182" r="3.5" {...d(6)} />
        <circle className="ha-dot" cx="236" cy="132" r="3.5" {...d(7)} />
        <circle className="ha-dot gold" cx="314" cy="82" r="4.5" {...d(8)} />
    </svg>
);

/* Annual report: tabbed report, audited stamp, and a coffee (without falling asleep) */
export const AnnualReportArt = () => (
    <svg className="ha" viewBox="0 0 320 260" role="img" aria-label="Line art: an annual report with section tabs, an audited stamp and a cup of coffee">
        {/* back page + report */}
        <rect className="ha-draw thin" pathLength="1" x="58" y="30" width="140" height="190" rx="10" {...d(0)} />
        <rect className="ha-draw" pathLength="1" x="72" y="18" width="140" height="196" rx="10" {...d(1)} />
        {/* cover: icon, title lines */}
        <circle className="ha-draw accent" pathLength="1" cx="142" cy="58" r="16" {...d(2)} />
        <path className="ha-draw accent" pathLength="1" d="M133 63l6-6 4 4 9-9" {...d(2)} />
        <path className="ha-draw" pathLength="1" d="M108 96h68" {...d(3)} />
        <path className="ha-draw thin" pathLength="1" d="M100 116h84M106 130h72M112 144h60" {...d(3)} />
        {/* section tabs */}
        <path className="ha-draw accent" pathLength="1" d="M212 40h34a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-34" {...d(4)} />
        <path className="ha-draw" pathLength="1" d="M212 70h30a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-30" {...d(5)} />
        <path className="ha-draw" pathLength="1" d="M212 100h26a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-26" {...d(6)} />
        <path className="ha-draw thin" pathLength="1" d="M212 130h22a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6h-22" {...d(7)} />
        {/* audited stamp */}
        <circle className="ha-draw gold" pathLength="1" cx="178" cy="186" r="20" {...d(6)} />
        <path className="ha-draw gold" pathLength="1" d="M169 186l6 6 12-12" {...d(7)} />
        {/* coffee cup with steam */}
        <path className="ha-draw" pathLength="1" d="M236 188h50v22a18 18 0 0 1-18 18h-14a18 18 0 0 1-18-18z" {...d(8)} />
        <path className="ha-draw" pathLength="1" d="M286 194h6a9 9 0 0 1 0 18h-6" {...d(8)} />
        <path className="ha-draw thin" pathLength="1" d="M226 236h70" {...d(8)} />
        <path className="ha-draw gold" pathLength="1" d="M250 176c-6-7 6-11 0-18M264 176c-6-7 6-11 0-18M278 176c-6-7 6-11 0-18" {...d(9)} />
        {/* sparkles */}
        <path className="ha-draw thin gold" pathLength="1" d="M30 80v12M24 86h12M290 70v10M285 75h10" {...d(9)} />
    </svg>
);

/* Position sizing: small vs oversized position on a balance, a shield for capital */
export const PositionSizingArt = () => (
    <svg className="ha" viewBox="0 0 320 260" role="img" aria-label="Line art: a balance weighing a small and a large position, with a shield protecting capital">
        {/* balance */}
        <path className="ha-draw gold" pathLength="1" d="M150 46v168M112 222h76" {...d(0)} />
        <circle className="ha-draw gold" pathLength="1" cx="150" cy="40" r="6" {...d(0)} />
        <path className="ha-draw" pathLength="1" d="M60 92L240 62" {...d(1)} />
        {/* left pan: small, steady position */}
        <path className="ha-draw thin" pathLength="1" d="M60 92l-22 52M60 92l22 52" {...d(2)} />
        <path className="ha-draw accent" pathLength="1" d="M30 144h60a30 12 0 0 1-60 0z" {...d(3)} />
        <path className="ha-draw accent" pathLength="1" d="M48 136h24v-12H48z" {...d(4)} />
        {/* right pan: oversized position */}
        <path className="ha-draw thin" pathLength="1" d="M240 62l-22 52M240 62l22 52" {...d(2)} />
        <path className="ha-draw bad" pathLength="1" d="M210 114h60a30 12 0 0 1-60 0z" {...d(3)} />
        <path className="ha-draw bad" pathLength="1" d="M222 106h36V70h-36z" {...d(4)} />
        {/* shield guarding capital */}
        <path className="ha-draw accent" pathLength="1" d="M264 178l30 10v18c0 18-14 28-30 34-16-6-30-16-30-34v-18z" {...d(6)} />
        <path className="ha-draw accent" pathLength="1" d="M252 208l9 9 16-18" {...d(7)} />
        {/* steady line */}
        <path className="ha-draw thin gold" pathLength="1" d="M20 236c30-4 44-14 66-14s34 8 56 2" {...d(8)} />
        <path className="ha-draw thin gold" pathLength="1" d="M300 30v10M295 35h10M24 40v10M19 45h10" {...d(9)} />
    </svg>
);

/* Mutual funds: many investors pooling into one fund (a pie), with NAV tag */
export const MutualFundsArt = () => {
    const people = [[40, 60], [36, 150], [64, 226], [270, 46], [290, 140], [262, 222]];
    return (
        <svg className="ha" viewBox="0 0 320 260" role="img" aria-label="Line art: investors pooling money into one fund pie with a NAV tag">
            {/* lines from investors to the pool */}
            {people.map(([x, y], i) => (
                <path key={`l${i}`} className="ha-draw thin gold" pathLength="1" d={`M${x} ${y} L160 132`} {...d(0)} />
            ))}
            {/* investors */}
            {people.map(([x, y], i) => (
                <g key={`p${i}`}>
                    <circle className="ha-draw" pathLength="1" cx={x} cy={y - 8} r="7" {...d(1 + (i % 3))} />
                    <path className="ha-draw" pathLength="1" d={`M${x - 11} ${y + 12}c0-9 5-13 11-13s11 4 11 13`} {...d(1 + (i % 3))} />
                </g>
            ))}
            {/* the fund: a pie */}
            <circle className="ha-draw accent" pathLength="1" cx="160" cy="132" r="52" {...d(4)} />
            <path className="ha-draw accent" pathLength="1" d="M160 132V80M160 132l45 26M160 132l-45 26" {...d(5)} />
            <path className="ha-draw gold" pathLength="1" d="M160 132V80a52 52 0 0 1 45 26z" {...d(6)} />
            {/* NAV tag */}
            <path className="ha-draw gold" pathLength="1" d="M196 196h54l12 12-12 12h-54z" {...d(7)} />
            <circle className="ha-dot gold" cx="204" cy="208" r="3" {...d(8)} />
            <path className="ha-draw thin" pathLength="1" d="M214 204h28M214 212h18" {...d(8)} />
            <path className="ha-draw thin gold" pathLength="1" d="M300 92v10M295 97h10M18 104v10M13 109h10" {...d(9)} />
        </svg>
    );
};

/* Technical analysis: candles between support/resistance, breakout arrow, moving average */
export const TechnicalArt = () => {
    const candles = [[40, 160, 186, 150, 196], [70, 176, 150, 142, 184], [100, 150, 170, 140, 178], [130, 168, 140, 132, 176],
        [160, 142, 160, 134, 170], [190, 158, 112, 104, 166], [220, 112, 88, 80, 120], [250, 90, 60, 52, 98]];
    return (
        <svg className="ha" viewBox="0 0 320 260" role="img" aria-label="Line art: candlesticks bouncing between support and resistance, then breaking out with a moving average">
                        <path className="ha-draw gold" pathLength="1" d="M20 132h170" {...d(0)} />
            <path className="ha-draw accent" pathLength="1" d="M20 196h280" {...d(0)} />
            {candles.map(([x, o, c, h, l], i) => (
                <g key={x}>
                    <path className={`ha-draw ${c < o ? 'accent' : 'bad'}`} pathLength="1" d={`M${x} ${h}V${l}`} {...d(1 + i * 0.5)} />
                    <rect className={`ha-draw ${c < o ? 'accent' : 'bad'}`} pathLength="1" x={x - 8} y={Math.min(o, c)} width="16" height={Math.abs(c - o)} rx="2" {...d(1 + i * 0.5)} />
                </g>
            ))}
            <path className="ha-draw gold" pathLength="1" d="M30 176c40-6 70-10 110-14s70-30 100-62 40-44 50-50" {...d(6)} />
            <path className="ha-draw accent" pathLength="1" d="M262 40l24-22M272 18h14v14" {...d(8)} />
            <path className="ha-draw thin gold" pathLength="1" d="M300 70v10M295 75h10M24 40v10M19 45h10" {...d(9)} />
        </svg>
    );
};
