import React, { useState } from 'react';
import ToolShell, { Field } from './ToolShell';
import { inr, inrShort } from './format';

// CAGR = (end ÷ start)^(1 ÷ years) − 1
function cagr(start, end, years) {
    if (!(start > 0 && end > 0 && years > 0)) return null;
    return (end / start) ** (1 / years) - 1;
}

const CagrCalculator = () => {
    const [start, setStart] = useState(100000);
    const [end, setEnd] = useState(250000);
    const [years, setYears] = useState(5);

    const g = cagr(Number(start), Number(end), Number(years));
    const absolute = g === null ? 0 : (Number(end) / Number(start) - 1) * 100;
    const path = g === null ? [] : Array.from({ length: Math.min(Math.ceil(years), 30) + 1 }, (_, i) => ({ year: i, value: Number(start) * (1 + g) ** i }));
    const max = path.length ? Math.max(...path.map((p) => p.value)) : 1;

    const calculator = (
        <div className="tl-grid">
            <div className="tl-inputs">
                <Field label="Starting value" prefix="₹" value={start} onChange={setStart} min={1000} max={10000000} step={1000} />
                <Field label="Ending value" prefix="₹" value={end} onChange={setEnd} min={1000} max={50000000} step={1000} />
                <Field label="Time period" suffix="years" value={years} onChange={setYears} min={0.5} max={40} step={0.5} />
            </div>
            <div className="tl-results" aria-live="polite">
                {g !== null ? (
                    <>
                        <div className="tl-big">
                            <span>CAGR</span>
                            <strong className={g < 0 ? 'neg' : ''}>{(g * 100).toFixed(2)}% a year</strong>
                            <em>Total (absolute) return {absolute.toFixed(1)}% over {years} {Number(years) === 1 ? 'year' : 'years'}</em>
                        </div>
                        <div className="tl-chart tl-chart-line" role="img" aria-label={`Smooth path from ${inr(start)} to ${inr(end)} at ${(g * 100).toFixed(2)}% a year`}>
                            {path.map((p) => (
                                <div className="tl-bar" key={p.year} title={`Year ${p.year}: ${inr(p.value)}`}>
                                    <div className="tl-bar-stack" style={{ height: `${(p.value / max) * 100}%` }}><span className="gain" style={{ height: '100%' }} /></div>
                                    {(path.length <= 12 || p.year % Math.ceil(path.length / 10) === 0) && <i>{p.year}</i>}
                                </div>
                            ))}
                        </div>
                        <p className="tl-note">The steady yearly path that gets from {inrShort(start)} to {inrShort(end)}. Real investments zig-zag; CAGR smooths that out.</p>
                    </>
                ) : (
                    <p className="tl-note">Enter a starting value, an ending value and a time period above zero.</p>
                )}
            </div>
        </div>
    );

    return (
        <ToolShell
            eyebrow="Free calculator"
            title="CAGR"
            accent="Calculator"
            sub="Turn a starting value, an ending value and a time period into one yearly growth rate, so you can compare investments fairly."
            calculator={calculator}
            articles={['fundamental-analysis-wealth-creators-vs-destroyers', 'how-to-read-an-annual-report']}
        >
            <h2>What is CAGR?</h2>
            <p>
                CAGR (Compound Annual Growth Rate) is the steady yearly rate at which something would have had to grow to get
                from its starting value to its ending value. Real investments rise and fall year to year; CAGR replaces that
                bumpy path with one smooth number, which makes it easy to compare a stock, a fund, a company's sales or its
                profits over different periods.
            </p>
            <h2>The formula</h2>
            <p className="tl-formula">CAGR = (Ending value ÷ Starting value)<sup>1 ÷ years</sup> − 1</p>
            <h2>Example</h2>
            <p>
                An investment grows from ₹1,00,000 to ₹2,50,000 in 5 years. The total return is 150%, but the CAGR is about
                <strong> 20.1% a year</strong>. Dividing 150% by 5 (30%) would overstate it, because each year's growth builds
                on the year before.
            </p>
            <h2>CAGR vs absolute return</h2>
            <ul>
                <li><strong>Absolute return</strong> is the total change, ignoring time. Fine for periods under a year.</li>
                <li><strong>CAGR</strong> accounts for time and compounding, so 50% over 2 years and 50% over 6 years look as different as they are.</li>
                <li>For SIPs with many separate investments, XIRR is the better measure, because each instalment is invested for a different length of time.</li>
            </ul>
        </ToolShell>
    );
};

export default CagrCalculator;
