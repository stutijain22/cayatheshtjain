import React, { useState } from 'react';
import Reveal from '../components/Reveal';
import './Courses.css';

// Launch-notification sign-ups go to this inbox (same FormSubmit setup as the contact form)
const NOTIFY_TO_EMAIL = 'tradewithyathesht@gmail.com';
const NOTIFY_ENDPOINT = `https://formsubmit.co/ajax/${NOTIFY_TO_EMAIL}`;

// Topics being prepared — shown as locked previews, not as courses on sale
const UPCOMING = [
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
            </svg>
        ),
        tag: 'Beginner',
        title: 'Stock Market Foundations',
        text: 'How markets work, reading a share price, and building a disciplined investing mindset from day one.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 15l3-3 3 2 4-5" /><path d="M7 8h2" />
            </svg>
        ),
        tag: 'Intermediate',
        title: 'Fundamental Analysis, the CA Way',
        text: 'Reading financial statements like a Chartered Accountant — spotting quality businesses and red flags.',
    },
    {
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 4v16" /><rect x="4" y="8" width="4" height="6" rx="1" /><path d="M12 3v18" /><rect x="10" y="6" width="4" height="9" rx="1" /><path d="M18 6v14" /><rect x="16" y="10" width="4" height="5" rx="1" />
            </svg>
        ),
        tag: 'Advanced',
        title: 'Technical Analysis & Swing Trading',
        text: 'Charts, trends and momentum — combined with fundamentals in the "Double Engine" approach.',
    },
];

// Decorative rising candlesticks for the hero
const CANDLES = [
    [62, 40, 'up'], [55, 28, 'dn'], [50, 36, 'up'], [44, 30, 'up'], [48, 22, 'dn'], [40, 34, 'up'],
    [34, 30, 'up'], [38, 20, 'dn'], [30, 34, 'up'], [24, 28, 'up'], [27, 18, 'dn'], [18, 32, 'up'],
    [14, 26, 'up'], [16, 16, 'dn'], [8, 30, 'up'],
];

const CoursesPage = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(''); // '', 'sending', 'done', 'error'
    const [error, setError] = useState('');

    const notify = (e) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError('Please enter a valid email address.');
            return;
        }
        setError('');
        setStatus('sending');
        fetch(NOTIFY_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                email,
                'Request': 'Notify me when courses launch',
                _subject: 'New course waitlist sign-up',
                _template: 'table',
                _captcha: 'false',
            }),
        })
            .then((res) => res.json().catch(() => ({})).then((d) => ({ ok: res.ok, d })))
            .then(({ ok, d }) => setStatus(ok && String(d.success) === 'true' ? 'done' : 'error'))
            .catch(() => setStatus('error'));
    };

    return (
        <div className="courses-page">
            {/* ---------- Hero ---------- */}
            <section className="courses-hero">
                <div className="courses-orb orb-a" aria-hidden="true" />
                <div className="courses-orb orb-b" aria-hidden="true" />
                <div className="courses-orb orb-c" aria-hidden="true" />

                <svg className="courses-candles" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
                    {CANDLES.map(([top, h, dir], i) => {
                        const x = 10 + i * 19;
                        return (
                            <g key={i} className={`cc cc-${dir}`} style={{ animationDelay: `${i * 0.12}s` }}>
                                <line x1={x} y1={top - 6} x2={x} y2={top + h + 6} />
                                <rect x={x - 4} y={top} width="8" height={h} rx="1.5" />
                            </g>
                        );
                    })}
                </svg>

                <div className="container courses-hero-inner">
                    <Reveal direction="up" once>
                        <span className="courses-eyebrow">
                            <span className="courses-pulse" aria-hidden="true" /> Courses
                        </span>
                        <h1 className="courses-title">
                            Something valuable is <span className="courses-shimmer">coming soon</span>
                        </h1>
                        <p className="courses-subtitle">
                            Structured courses on investing and trading — built from a Chartered Accountant's lens and
                            years of real market experience. We're putting the finishing touches on them.
                        </p>

                        <div className="courses-progress" role="img" aria-label="Courses in the making">
                            <div className="courses-progress-bar"><span /></div>
                            <span className="courses-progress-label">In the making</span>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* ---------- Upcoming topics ---------- */}
            <section className="courses-body">
                <div className="container">
                    <Reveal direction="up" once>
                        <h2 className="courses-h2">What we're preparing</h2>
                        <p className="courses-lead">A first look at the topics on the way.</p>
                    </Reveal>

                    <div className="courses-grid">
                        {UPCOMING.map((c, i) => (
                            <Reveal key={c.title} direction="up" delay={i + 1} once className="courses-reveal">
                                <article className="course-card">
                                    <div className="course-card-glow" aria-hidden="true" />
                                    <div className="course-card-top">
                                        <div className="course-icon">{c.icon}</div>
                                        <span className="course-lock" title="Coming soon">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                                                <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                            </svg>
                                            Coming soon
                                        </span>
                                    </div>
                                    <span className="course-tag">{c.tag}</span>
                                    <h3 className="course-title">{c.title}</h3>
                                    <p className="course-text">{c.text}</p>
                                </article>
                            </Reveal>
                        ))}
                    </div>

                    {/* ---------- Notify me ---------- */}
                    <Reveal direction="up" once>
                        <div className="courses-notify">
                            <div className="courses-notify-text">
                                <h2>Be the first to know</h2>
                                <p>Leave your email and we'll let you know the moment the courses go live.</p>
                            </div>

                            {status === 'done' ? (
                                <p className="courses-notify-done">✓ You're on the list! We'll email you at launch.</p>
                            ) : (
                                <form className="courses-notify-form" onSubmit={notify} noValidate>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your email address"
                                        aria-label="Your email address"
                                    />
                                    <button type="submit" disabled={status === 'sending'}>
                                        {status === 'sending' ? 'Adding…' : 'Notify me'}
                                    </button>
                                </form>
                            )}
                            {error && <p className="courses-notify-error">{error}</p>}
                            {status === 'error' && <p className="courses-notify-error">Couldn't add you just now — please try again.</p>}
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    );
};

export default CoursesPage;
