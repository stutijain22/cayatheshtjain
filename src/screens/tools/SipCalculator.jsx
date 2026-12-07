import React, { useMemo, useState } from 'react';
import ToolShell, { Field } from './ToolShell';
import { inr, inrShort } from './format';

// Month-by-month SIP growth: invest at the start of each month, compound monthly,
// raise the monthly amount by `stepUp`% once a year.
function sipSchedule(monthly, annualRate, years, stepUp = 0) {
    const r = annualRate / 100 / 12;
    let value = 0;
    let invested = 0;
    let amount = monthly;
    const yearly = [];
    for (let m = 1; m <= years * 12; m += 1) {
        value = (value + amount) * (1 + r);
        invested += amount;
        if (m % 12 === 0) {
            yearly.push({ year: m / 12, invested, value });
            amount *= 1 + stepUp / 100;
        }
    }
    return { invested, value, gains: value - invested, yearly };
}

const SipCalculator = () => {
    const [monthly, setMonthly] = useState(10000);
    const [rate, setRate] = useState(12);
    const [years, setYears] = useState(15);
    const [stepUp, setStepUp] = useState(0);

    const ok = monthly > 0 && rate >= 0 && years >= 1 && years <= 50;
    const res = useMemo(
        () => (ok ? sipSchedule(Number(monthly), Number(rate), Math.round(years), Number(stepUp) || 0) : null),
        [ok, monthly, rate, years, stepUp],
    );
    const max = res ? res.value : 1;
    // At most ~15 bars: show every k-th year, always ending on the final year
    const every = res ? Math.ceil(res.yearly.length / 15) : 1;
    const bars = res ? res.yearly.filter((y, i, a) => (a.length - 1 - i) % every === 0) : [];

    const calculator = (
        <div className="tl-grid">
            <div className="tl-inputs">
                <Field label="Monthly investment" prefix="₹" value={monthly} onChange={setMonthly} min={500} max={200000} step={500} />
                <Field label="Expected return (yearly)" suffix="%" value={rate} onChange={setRate} min={1} max={30} step={0.5} />
                <Field label="Time period" suffix="years" value={years} onChange={setYears} min={1} max={40} />
                <Field label="Yearly step-up (optional)" suffix="%" value={stepUp} onChange={setStepUp} min={0} max={25}
                    hint="Raise your SIP by this much every year, e.g. with your salary." />
            </div>
            <div className="tl-results" aria-live="polite">
                {res ? (
                    <>
                        <div className="tl-big">
                            <span>Estimated value</span>
                            <strong>{inrShort(res.value)}</strong>
                            <em>{inr(res.value)}</em>
                        </div>
                        <div className="tl-split">
                            <div><span className="tl-dot inv" />Invested<strong>{inrShort(res.invested)}</strong></div>
                            <div><span className="tl-dot gain" />Est. returns<strong>{inrShort(res.gains)}</strong></div>
                        </div>
                        <div className="tl-chart" role="img" aria-label={`Growth over ${years} years: invested ${inr(res.invested)}, value ${inr(res.value)}`}>
                            {bars.map((y) => (
                                <div className="tl-bar" key={y.year} title={`Year ${y.year}: ${inr(y.value)}`}>
                                    <div className="tl-bar-stack" style={{ height: `${(y.value / max) * 100}%` }}>
                                        <span className="gain" style={{ height: `${((y.value - y.invested) / y.value) * 100}%` }} />
                                        <span className="inv" />
                                    </div>
                                    <i>{y.year}</i>
                                </div>
                            ))}
                        </div>
                        <p className="tl-note">Year-end value. Gold: estimated returns. Teal: money you put in.</p>
                    </>
                ) : (
                    <p className="tl-note">Enter an amount, a return and 1 to 50 years to see the result.</p>
                )}
            </div>
        </div>
    );

    return (
        <ToolShell
            eyebrow="Free calculator"
            title="SIP"
            accent="Calculator"
            sub="See what a monthly SIP in a mutual fund could grow into, with an optional yearly step-up. Free, instant, and nothing to sign up for."
            calculator={calculator}
            articles={['mutual-funds-101', 'where-should-your-money-live']}
        >
            <h2>What is a SIP?</h2>
            <p>
                A SIP (Systematic Investment Plan) invests a fixed amount in a mutual fund every month. Each instalment buys
                units at that month's NAV, so you buy more units when prices are low and fewer when they are high. Over long
                periods, compounding does the heavy lifting: returns start earning returns of their own.
            </p>
            <h2>How this calculator works</h2>
            <p>
                It assumes you invest at the start of every month and that the yearly return you enter is earned steadily,
                compounded monthly. That is the same method most Indian SIP calculators use:
            </p>
            <p className="tl-formula">Future value = P × [(1 + r)<sup>n</sup> − 1] ÷ r × (1 + r)</p>
            <p>
                where <strong>P</strong> is the monthly amount, <strong>r</strong> the monthly rate (yearly return ÷ 12) and
                <strong> n</strong> the number of months. With a step-up, the monthly amount rises once a year and the growth is
                worked out month by month.
            </p>
            <h2>Example</h2>
            <p>
                ₹10,000 a month for 15 years at 12% a year: you invest ₹18 lakh and the estimated value is about ₹50 lakh.
                Add a 10% yearly step-up and you invest about ₹38 lakh in total, with an estimated value of about ₹87 lakh.
            </p>
            <h2>Keep in mind</h2>
            <ul>
                <li>Real returns are never this smooth. Equity funds can fall 20–30% in a bad year and recover later.</li>
                <li>The result is before tax and before inflation. ₹50 lakh in 15 years will buy less than ₹50 lakh today.</li>
                <li>Costs matter: a direct plan with a lower expense ratio leaves more of the return with you.</li>
            </ul>
        </ToolShell>
    );
};

export default SipCalculator;
