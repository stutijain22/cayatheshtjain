import React from 'react';

/*
 * Chart for the Chart challenge. Prices are real numbers; the chart scales itself.
 *
 * chart = {
 *   candles: [[open, high, low, close], ...]   or   line: [close, ...]
 *   focus:  [from, to]            highlight box around candles (indices)
 *   taps:   [i, i, i]             tappable candles, labelled A, B, C (option index = position)
 *   levels: [{ p, label, tone }]  horizontal line; tone 'bull' | 'bear' | 'gold'
 *           [{ from: [i, p], to: [i, p] }]  sloped line
 *           add `id: 'A'` to make a line tappable (option index = order of ids);
 *           sloped lines show the tag at the start, or at the end with `tagEnd: true`
 *   ma:     [value | null, ...]   moving average drawn over the price
 *   volume: [n, ...]              volume bars under the price
 *   osc:    { values, label, hi, lo }  oscillator panel (e.g. RSI)
 *   guide:  [i, j]                dashed line joining two peaks (price and oscillator)
 *   marks:  [i]                   gold ring on a point
 *   axis:   true                  price labels on the right
 * }
 */

const BULL = '#52ab98';
const BEAR = '#e8807f';
const GOLD = '#d9b968';
const MINT = '#7fcab8';
const TONE = { bull: MINT, bear: BEAR, gold: GOLD };
const LETTERS = 'ABCDEF';

const niceStep = (range) => [1, 2, 5, 10, 20, 25, 50, 100].find((s) => range / s <= 8) || 100;

const QuizChart = ({ chart, mini = false, picked, onPick }) => {
    const isLine = !!chart.line;
    const n = isLine ? chart.line.length : chart.candles.length;
    const W = mini ? 200 : 300;
    const MAIN = mini ? 130 : 150;
    const VOL = chart.volume ? (mini ? 26 : 34) : 0;
    const OSC = chart.osc ? 74 : 0;
    const H = MAIN + VOL + OSC + (OSC ? 6 : 0);
    const axisW = chart.axis && !mini ? 38 : 0;
    const left = 10;
    const right = W - 10 - axisW;
    const step = (right - left) / n;
    const x = (i) => left + step * (i + 0.5);

    // price scale
    const prices = [];
    if (isLine) prices.push(...chart.line);
    else chart.candles.forEach(([, h, l]) => prices.push(h, l));
    (chart.levels || []).forEach((lv) => (lv.from ? prices.push(lv.from[1], lv.to[1]) : prices.push(lv.p)));
    (chart.ma || []).forEach((v) => v != null && prices.push(v));
    let lo = Math.min(...prices);
    let hi = Math.max(...prices);
    const pad = (hi - lo) * 0.1 || 2;
    lo -= pad; hi += pad;
    const top = 12;
    const bot = MAIN - 8;
    const y = (p) => top + ((hi - p) / (hi - lo)) * (bot - top);

    const canPick = typeof onPick === 'function' && picked == null;
    const pickProps = (opt, label) => (canPick ? {
        role: 'button',
        tabIndex: 0,
        'aria-label': label,
        className: 'qc-hit',
        onClick: () => onPick(opt),
        onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(opt); } },
    } : { className: 'qc-hit off' });

    const bodyW = Math.min(mini ? 12 : 14, step * 0.56);
    const tappableLevels = (chart.levels || []).filter((lv) => lv.id);

    return (
        <svg viewBox={`0 0 ${W} ${H}`} className={`qe-chart ${mini ? 'mini' : ''}`} role="img" aria-label={chart.alt || 'Price chart'}>
            {/* price axis */}
            {axisW > 0 && (() => {
                const s = niceStep(hi - lo);
                const ticks = [];
                for (let t = Math.ceil(lo / s) * s; t <= hi; t += s) ticks.push(t);
                return ticks.map((t) => (
                    <g key={t}>
                        <line x1={left} x2={right} y1={y(t)} y2={y(t)} stroke="rgba(255,255,255,0.06)" />
                        <text x={W - 6} y={y(t) + 3} textAnchor="end" className="qc-axis">₹{t}</text>
                    </g>
                ));
            })()}

            {/* focus box */}
            {chart.focus && !isLine && (() => {
                const [a, b] = chart.focus;
                const seg = chart.candles.slice(a, b + 1);
                const t = Math.min(...seg.map((c) => y(c[1])));
                const bt = Math.max(...seg.map((c) => y(c[2])));
                return <rect className="qe-focus" x={x(a) - step * 0.48} y={t - 7} width={step * (b - a + 0.96)} height={bt - t + 14} rx="8" fill="rgba(217,185,104,0.14)" stroke={GOLD} strokeDasharray="3 3" />;
            })()}

            {/* levels */}
            {(chart.levels || []).map((lv, k) => {
                const col = TONE[lv.tone] || GOLD;
                const x1 = lv.from ? x(lv.from[0]) : left;
                const x2 = lv.from ? x(lv.to[0]) : right;
                const y1 = lv.from ? y(lv.from[1]) : y(lv.p);
                const y2 = lv.from ? y(lv.to[1]) : y(lv.p);
                const opt = lv.id ? tappableLevels.indexOf(lv) : -1;
                const sel = opt >= 0 && picked === opt;
                return (
                    <g key={`lv${k}`}>
                        <line x1={x1} x2={x2} y1={y1} y2={y2} stroke={sel ? '#f2dfae' : col} strokeWidth={sel ? 2.6 : 1.5} strokeDasharray={lv.id ? '0' : '5 5'} pointerEvents="none" />
                        {lv.label && <text x={x1 + 2} y={y1 - 5} className="qc-lvl" fill={col}>{lv.label}</text>}
                    </g>
                );
            })}

            {/* price */}
            {isLine ? (
                <>
                    <polyline points={chart.line.map((p, i) => `${x(i)},${y(p)}`).join(' ')} fill="none" stroke={MINT} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
                    <polygon points={`${x(0)},${bot} ${chart.line.map((p, i) => `${x(i)},${y(p)}`).join(' ')} ${x(n - 1)},${bot}`} fill="url(#qcFade)" opacity="0.5" />
                </>
            ) : chart.candles.map(([o, h, l, c], i) => {
                const col = o === c ? '#e3eff2' : c > o ? BULL : BEAR;
                const tapIdx = (chart.taps || []).indexOf(i);
                const sel = tapIdx >= 0 && picked === tapIdx;
                return (
                    <g key={i}>
                        {sel && <rect x={x(i) - step * 0.46} y={y(h) - 6} width={step * 0.92} height={y(l) - y(h) + 12} rx="6" fill="rgba(242,223,174,0.18)" stroke="#f2dfae" strokeWidth="1.4" />}
                        <line x1={x(i)} x2={x(i)} y1={y(h)} y2={y(l)} stroke={col} strokeWidth="1.6" />
                        <rect x={x(i) - bodyW / 2} y={Math.min(y(o), y(c)) - (o === c ? 1.2 : 0)} width={bodyW} height={Math.max(2.4, Math.abs(y(o) - y(c)))} rx="2" fill={col} />
                        {tapIdx >= 0 && (
                            <>
                                <g pointerEvents="none">
                                    <circle cx={x(i)} cy={y(h) - 14} r="8" fill={sel ? '#f2dfae' : '#0f2e36'} stroke={GOLD} strokeWidth="1.5" />
                                    <text x={x(i)} y={y(h) - 10.5} textAnchor="middle" className="qc-tag" fill={sel ? '#0f2e36' : GOLD}>{LETTERS[tapIdx]}</text>
                                </g>
                                <rect {...pickProps(tapIdx, `Candle ${LETTERS[tapIdx]}`)} x={x(i) - step / 2} y={top - 10} width={step} height={bot - top + 16} fill="transparent" />
                            </>
                        )}
                    </g>
                );
            })}

            {/* moving average */}
            {chart.ma && (
                <polyline
                    points={chart.ma.map((v, i) => (v == null ? null : `${x(i)},${y(v)}`)).filter(Boolean).join(' ')}
                    fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="1 0" opacity="0.95"
                />
            )}
            {chart.ma && !mini && (() => {
                const i0 = chart.ma.findIndex((v) => v != null);
                return <text x={x(i0)} y={y(chart.ma[i0]) - 7} className="qc-lvl" fill={GOLD}>{chart.maLabel || 'MOVING AVG'}</text>;
            })()}

            {/* peaks guide */}
            {chart.guide && isLine && (
                <line x1={x(chart.guide[0])} x2={x(chart.guide[1])} y1={y(chart.line[chart.guide[0]]) - 6} y2={y(chart.line[chart.guide[1]]) - 6} stroke={GOLD} strokeDasharray="4 3" strokeWidth="1.4" />
            )}

            {/* marks */}
            {(chart.marks || []).map((i) => {
                const p = isLine ? chart.line[i] : chart.candles[i][3];
                return <circle key={`m${i}`} className="qe-focus" cx={x(i)} cy={y(p)} r="7" fill="none" stroke={GOLD} strokeWidth="1.8" />;
            })}

            {/* volume */}
            {chart.volume && (() => {
                const vmax = Math.max(...chart.volume);
                const base = MAIN + VOL - 2;
                return (
                    <g>
                        <line x1={left} x2={right} y1={MAIN + 1} y2={MAIN + 1} stroke="rgba(255,255,255,0.08)" />
                        {!mini && <text x={left} y={MAIN + 10} className="qc-axis">VOLUME</text>}
                        {chart.volume.map((v, i) => {
                            const c = chart.candles ? chart.candles[i] : null;
                            const col = c && c[3] < c[0] ? BEAR : BULL;
                            const hgt = (v / vmax) * (VOL - 6);
                            return <rect key={`v${i}`} x={x(i) - bodyW / 2} y={base - hgt} width={bodyW} height={hgt} rx="1.5" fill={col} opacity="0.55" />;
                        })}
                    </g>
                );
            })()}

            {/* oscillator */}
            {chart.osc && (() => {
                const o = chart.osc;
                const t0 = MAIN + VOL + 10;
                const b0 = t0 + OSC - 8;
                const oy = (v) => t0 + ((90 - Math.max(20, Math.min(90, v))) / 70) * (b0 - t0);
                return (
                    <g>
                        <rect x={left} y={t0} width={right - left} height={b0 - t0} rx="6" fill="rgba(255,255,255,0.03)" />
                        {[o.hi, o.lo].filter((v) => v != null).map((v) => (
                            <line key={v} x1={left} x2={right} y1={oy(v)} y2={oy(v)} stroke="rgba(255,255,255,0.18)" strokeDasharray="3 4" />
                        ))}
                        <text x={left + 4} y={t0 + 10} className="qc-axis">{o.label}</text>
                        <polyline points={o.values.map((v, i) => `${x(i)},${oy(v)}`).join(' ')} fill="none" stroke="#c7b4f0" strokeWidth="2" strokeLinejoin="round" />
                        {chart.guide && <line x1={x(chart.guide[0])} x2={x(chart.guide[1])} y1={oy(o.values[chart.guide[0]]) - 5} y2={oy(o.values[chart.guide[1]]) - 5} stroke={GOLD} strokeDasharray="4 3" strokeWidth="1.4" />}
                    </g>
                );
            })()}

            {/* line tags (A, B, C) on top of the candles */}
            {tappableLevels.map((lv, opt) => {
                const col = TONE[lv.tone] || GOLD;
                const sel = picked === opt;
                const atStart = lv.from && !lv.tagEnd;
                const tx = atStart ? x(lv.from[0]) : (lv.from ? x(lv.to[0]) : right) - 2;
                const ty = y(lv.from ? (atStart ? lv.from[1] : lv.to[1]) : lv.p);
                return (
                    <g key={`tag${opt}`} pointerEvents="none">
                        <circle cx={tx} cy={ty} r="8" fill={sel ? '#f2dfae' : '#0f2e36'} stroke={col} strokeWidth="1.5" />
                        <text x={tx} y={ty + 3.5} textAnchor="middle" className="qc-tag" fill={sel ? '#0f2e36' : col}>{lv.id}</text>
                    </g>
                );
            })}

            {/* tappable lines go on top so candles don't swallow the tap */}
            {tappableLevels.map((lv, opt) => (
                <line
                    key={`hit${opt}`}
                    {...pickProps(opt, `Line ${lv.id}`)}
                    x1={lv.from ? x(lv.from[0]) : left}
                    x2={lv.from ? x(lv.to[0]) : right}
                    y1={y(lv.from ? lv.from[1] : lv.p)}
                    y2={y(lv.from ? lv.to[1] : lv.p)}
                    stroke="transparent"
                    strokeWidth="14"
                />
            ))}

            <defs>
                <linearGradient id="qcFade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={MINT} stopOpacity="0.35" />
                    <stop offset="1" stopColor={MINT} stopOpacity="0" />
                </linearGradient>
            </defs>
        </svg>
    );
};

export default QuizChart;
