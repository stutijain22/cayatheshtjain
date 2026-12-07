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

const Card = ({ t, cta }) => (
    <Link to={t.path} className="course-card tl-hub-card">
        <div className="course-icon">{ICONS[t.short]}</div>
        <h3 className="course-title">{t.name}</h3>
        <p className="course-text">{t.blurb}</p>
        <span className="tl-hub-go">{cta} →</span>
    </Link>
);

const ToolsHub = () => (
    <ToolShell
        eyebrow="Free tools"
        title="Free investing"
        accent="tools"
        sub="Simple, honest calculators and quizzes for Indian investors and traders. No sign-up, no ads, and every formula explained."
        calculator={
            <>
                <h2 className="tl-hub-h">Calculators</h2>
                <div className="tl-hub">
                    {TOOLS.map((t) => <Card key={t.path} t={t} cta="Open calculator" />)}
                </div>
                <h2 className="tl-hub-h">Quizzes</h2>
                <div className="tl-hub tl-hub-2">
                    {QUIZZES.map((t) => <Card key={t.path} t={t} cta="Take the quiz" />)}
                </div>
            </>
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
