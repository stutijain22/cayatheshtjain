import React, { useState } from 'react';
import ToolShell, { Field } from './ToolShell';
import { inr, inrPrice } from './format';

// Shares to buy = (capital × risk%) ÷ (entry − stop-loss), rounded down.
function positionSize(capital, riskPct, entry, stop) {
    const riskAmount = (capital * riskPct) / 100;
    const perShare = Math.abs(entry - stop);
    if (!(capital > 0 && riskPct > 0 && entry > 0 && stop > 0 && perShare > 0)) return null;
    const qty = Math.floor(riskAmount / perShare);
    const value = qty * entry;
    return { riskAmount, perShare, qty, value, pctOfCapital: (value / capital) * 100, actualRisk: qty * perShare, short: stop > entry };
}

const PositionSizeCalculator = () => {
    const [capital, setCapital] = useState(100000);
    const [risk, setRisk] = useState(1);
    const [entry, setEntry] = useState(500);
    const [stop, setStop] = useState(480);
    const [target, setTarget] = useState(540);

    const res = positionSize(Number(capital), Number(risk), Number(entry), Number(stop));
    const reward = res && target > 0 ? Math.abs(Number(target) - Number(entry)) : 0;
    const rr = res && reward > 0 ? reward / res.perShare : 0;
    const tooBig = res && res.pctOfCapital > 100;

    const calculator = (
        <div className="tl-grid">
            <div className="tl-inputs">
                <Field label="Trading capital" prefix="₹" value={capital} onChange={setCapital} min={10000} max={5000000} step={5000} />
                <Field label="Risk per trade" suffix="%" value={risk} onChange={setRisk} min={0.25} max={5} step={0.25}
                    hint="Many traders keep this at 1–2% of capital." />
                <Field label="Entry price" prefix="₹" value={entry} onChange={setEntry} min={1} max={10000} step={0.05} />
                <Field label="Stop-loss price" prefix="₹" value={stop} onChange={setStop} min={1} max={10000} step={0.05} />
                <Field label="Target price (optional)" prefix="₹" value={target} onChange={setTarget} min={0} max={10000} step={0.05} />
            </div>
            <div className="tl-results" aria-live="polite">
                {res ? (
                    <>
                        <div className="tl-big">
                            <span>{res.short ? 'Sell short up to' : 'Buy up to'}</span>
                            <strong>{res.qty.toLocaleString('en-IN')} shares</strong>
                            <em>Position value {inr(res.value)}</em>
                        </div>
                        <dl className="tl-stats">
                            <div><dt>Max loss you allow</dt><dd>{inr(res.riskAmount)}</dd></div>
                            <div><dt>Risk per share</dt><dd>{inrPrice(Math.round(res.perShare * 100) / 100)}</dd></div>
                            <div><dt>Loss if stop-loss hits</dt><dd>{inr(res.actualRisk)}</dd></div>
                            <div><dt>Share of your capital</dt><dd>{res.pctOfCapital.toFixed(1)}%</dd></div>
                            {rr > 0 && <div><dt>Reward : risk</dt><dd className={rr >= 2 ? 'good' : 'warn'}>{rr.toFixed(2)} : 1</dd></div>}
                        </dl>
                        {tooBig && <p className="tl-warn">This position is bigger than your capital. A wider stop-loss or a smaller risk % would bring it within reach.</p>}
                        {!tooBig && rr > 0 && rr < 1.5 && <p className="tl-warn">The target is close compared with the stop-loss. Many traders look for at least 2 : 1.</p>}
                    </>
                ) : (
                    <p className="tl-note">Enter your capital, risk %, and an entry and stop-loss that are different prices.</p>
                )}
            </div>
        </div>
    );

    return (
        <ToolShell
            eyebrow="Free calculator"
            title="Position Size"
            accent="Calculator"
            sub="Work out how many shares to buy so that if your stop-loss hits, you lose only the amount you decided in advance."
            calculator={calculator}
            articles={['position-sizing-the-boring-skill', 'technical-analysis-decoded']}
        >
            <h2>What is position sizing?</h2>
            <p>
                Position sizing is deciding how much to put into one trade. Most traders who blow up don't do it by picking bad
                stocks; they do it by betting too much on a single trade. Sizing every trade so that a loss is small keeps
                you in the game through the losing streaks every trader hits.
            </p>
            <h2>The formula</h2>
            <p className="tl-formula">Shares to buy = (Capital × Risk %) ÷ (Entry price − Stop-loss price)</p>
            <p>
                First decide the most you are willing to lose on this trade (your capital times your risk %). Then divide it
                by how much you lose on each share if the stop-loss hits. The answer, rounded down, is your position size.
            </p>
            <h2>Example</h2>
            <p>
                With ₹1,00,000 of capital and 1% risk, the most you allow yourself to lose is ₹1,000. You buy at ₹500 with a
                stop-loss at ₹480, so you risk ₹20 a share. ₹1,000 ÷ ₹20 = <strong>50 shares</strong>, a ₹25,000 position.
                If the stop-loss hits, you lose ₹1,000, which is 1% of your capital, and you can take the next trade calmly.
            </p>
            <h2>Keep in mind</h2>
            <ul>
                <li>A stop-loss is not guaranteed: a stock can open below it (a gap), so the real loss can be bigger.</li>
                <li>Brokerage, taxes and slippage add a little to every trade.</li>
                <li>Place the stop-loss where the trade idea is proven wrong, then size the position. Not the other way round.</li>
            </ul>
        </ToolShell>
    );
};

export default PositionSizeCalculator;
