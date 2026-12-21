import React from 'react';
import { Link } from 'react-router-dom';
import ToolShell from './ToolShell';
import { TOOLS } from './toolsList';

const ICONS = {
    SIP: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 20h18" /><rect x="5" y="13" width="3" height="5" rx="0.5" /><rect x="10.5" y="9" width="3" height="9" rx="0.5" /><rect x="16" y="4" width="3" height="14" rx="0.5" /></svg>,
    Size: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v18" /><path d="M5 7h14" /><path d="M5 7l-3 6a3 3 0 0 0 6 0z" /><path d="M19 7l-3 6a3 3 0 0 0 6 0z" /></svg>,
    Quiz: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" /><circle cx="12" cy="17.5" r="0.6" fill="currentColor" /></svg>,
    Chart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3v18" /><rect x="4" y="7" width="4" height="8" rx="0.5" /><path d="M12 5v14" /><rect x="10" y="9" width="4" height="6" rx="0.5" /><path d="M18 3v16" /><rect x="16" y="5" width="4" height="9" rx="0.5" /></svg>,
    CAGR: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 19c5 0 9-3 12-8s4-6 6-7" /><path d="M16 4h5v5" /></svg>,
};

const QUIZZES = [
    { path: '/quiz/market-iq', name: 'Market IQ Quiz', short: 'Quiz', blurb: 'Stocks, investing, trading and charts at three levels. Every answer explained.' },
    { path: '/quiz/chart-challenge', name: 'Chart Challenge', short: 'Chart', blurb: 'Read prices, tap candles and spot the lines on real-looking charts.' },
];

// A worked example for each tile (all checked against the calculators).
const EXAMPLES = {
    '/tools/sip-calculator': ['₹10,000/month × 20 yrs at 12%', '₹99.91 L'],
    '/tools/position-size-calculator': ['Risk ₹2,000 · Entry ₹500 · Stop ₹490', '200 shares'],
    '/tools/cagr-calculator': ['₹1 L → ₹2 L in 5 years', '14.87% a year'],
};
const QUIZ_META = {
    '/quiz/market-iq': ['3 levels', 'Every answer explained'],
    '/quiz/chart-challenge': ['Interactive charts', 'Tap & spot'],
};

const ToolTile = ({ t, n }) => {
    const [ex, res] = EXAMPLES[t.path] || [];
    return (
        <Link to={t.path} className="ftk-tile">
            <span className="ftk-tile-num" aria-hidden="true">{String(n).padStart(2, '0')}</span>
            <span className="ftk-tile-ico">{ICONS[t.short]}</span>
            <h3>{t.name}</h3>
            <p>{t.blurb}</p>
            {ex && (
                <span className="ftk-tile-ex">
                    <span>{ex}</span>
                    <b>= {res}</b>
                </span>
            )}
            <span className="ftk-tile-cta">Open calculator <span aria-hidden="true">→</span></span>
        </Link>
    );
};

const QuizCard = ({ t }) => (
    <Link to={t.path} className="ftk-quiz">
        <span className="ftk-quiz-ico">{ICONS[t.short]}</span>
        <span className="ftk-quiz-text">
            <h3>{t.name}</h3>
            <p>{t.blurb}</p>
            <span className="ftk-quiz-meta">{(QUIZ_META[t.path] || []).map((m) => <em key={m}>{m}</em>)}</span>
        </span>
        <span className="ftk-quiz-cta">Take the quiz <span aria-hidden="true">→</span></span>
    </Link>
);

const Head = ({ kicker, title, sub }) => (
    <header className="ftk-head">
        <span>{kicker}</span>
        <h2>{title}</h2>
        <p>{sub}</p>
    </header>
);

const ToolsHub = () => (
    <ToolShell
        eyebrow="Free tools"
        title="Free investing"
        accent="tools"
        sub="Simple, honest calculators and quizzes for Indian investors and traders. Plan a SIP, size a trade or check your real returns in seconds."
        plain
        calculator={
            <div className="ftk-hub">
                <Head kicker="Calculators" title="Run the numbers" sub="Three quick calculators for the questions every investor asks." />
                <div className="ftk-tiles">
                    {TOOLS.map((t, i) => <ToolTile key={t.path} t={t} n={i + 1} />)}
                </div>
                <Head kicker="Quizzes" title="Test what you know" sub="Free, a few minutes each, and every answer explained." />
                <div className="ftk-quizzes">
                    {QUIZZES.map((t) => <QuizCard key={t.path} t={t} />)}
                </div>
            </div>
        }
    >
        <h2>Why these tools</h2>
        <p>
            Good investing decisions start with a few simple numbers: what a monthly SIP could become, how much to put into
            a single trade, and how fast an investment really grew. These calculators answer those questions in seconds,
            with the maths shown so you can check it yourself.
        </p>
    </ToolShell>
);

export default ToolsHub;
