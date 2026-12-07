import React from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import './Project.css';

// Line-art icons drawn for each card (teal on a pale circle, like the old video icons), each with a gentle loop
const P = '#2b6777';   // primary
const A = '#52ab98';   // secondary
const line = { fill: 'none', stroke: P, strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const accent = { ...line, stroke: A };

const ICONS = {
    // 1. a magnifying glass scanning a sheet of accounts
    accounts: (
        <svg viewBox="0 0 48 48" aria-hidden="true" className="wu-svg wu-scan">
            <rect x="6" y="5" width="25" height="33" rx="3" {...line} />
            <path d="M11 12h15M11 18h15M11 24h9M11 30h6" {...line} strokeWidth="1.8" opacity="0.7" />
            <g className="wu-lens">
                <circle cx="31" cy="29" r="8.5" fill="#ffffff" {...line} />
                <path d="M27.5 32.5v-3M31 32.5v-6.5M34.5 32.5v-4.5" {...accent} />
                <path d="M37.2 35.2l5.3 5.3" {...line} strokeWidth="3" />
            </g>
        </svg>
    ),
    // 2. a research note with a "why?" bubble
    why: (
        <svg viewBox="0 0 48 48" aria-hidden="true" className="wu-svg wu-ask">
            <path d="M8 7h18l7 7v27a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" {...line} />
            <path d="M26 7v7h7" {...line} />
            <path className="wu-draw" pathLength="1" d="M11 21h16M11 27h16M11 33h10" {...accent} strokeWidth="1.9" />
            <g className="wu-bubble">
                <circle cx="36" cy="12" r="9" fill="#ffffff" {...line} />
                <path d="M33.4 9.6a2.7 2.7 0 1 1 3.8 2.5c-.7.3-1.2.9-1.2 1.7v.6" {...accent} strokeWidth="2.1" />
                <circle cx="36" cy="17.4" r="1.2" fill={A} />
            </g>
        </svg>
    ),
    // 3. a shield with a check: capital protected first
    shield: (
        <svg viewBox="0 0 48 48" aria-hidden="true" className="wu-svg wu-guard">
            <path className="wu-shield" d="M24 4l15 5.5v10.5c0 10.5-6.6 17.6-15 21.5C15.6 37.6 9 30.5 9 20V9.5z" {...line} />
            <path className="wu-draw" pathLength="1" d="M16.5 22.5l5.2 5.2 10-11" {...accent} strokeWidth="2.8" />
        </svg>
    ),
    // 4. a megaphone, crossed out: no hype
    noHype: (
        <svg viewBox="0 0 48 48" aria-hidden="true" className="wu-svg wu-mute">
            <path d="M9 19v10h6l15 9V10L15 19z" {...line} />
            <path d="M15 29l2 9h4l-1.5-7" {...line} />
            <path className="wu-waves" d="M35 18.5a7 7 0 0 1 0 11M38.5 15a12 12 0 0 1 0 18" {...accent} />
            <path className="wu-draw wu-slash" pathLength="1" d="M7 41L41 7" fill="none" stroke="#e07a7b" strokeWidth="3" strokeLinecap="round" />
        </svg>
    ),
    // 5. a newspaper with a lightbulb: big news, made simple
    news: (
        <svg viewBox="0 0 48 48" aria-hidden="true" className="wu-svg wu-bright">
            <path d="M5 12h27v26a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" {...line} />
            <path d="M32 18h4v20a3 3 0 0 1-3 3" {...line} />
            <path d="M10 18h17" {...line} strokeWidth="2.8" />
            <path d="M10 25h8M10 30h8M10 35h8M22 25h5v10h-5z" {...line} strokeWidth="1.7" opacity="0.7" />
            <g className="wu-bulb">
                <circle className="wu-bulb-glow" cx="38" cy="11" r="9" fill={A} opacity="0" />
                <path d="M38 4.5a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V18h5.2v-.7c0-.8.4-1.5 1-2A6 6 0 0 0 38 4.5z" fill="#ffffff" {...accent} />
                <path d="M36 20.5h4" {...accent} />
            </g>
        </svg>
    ),
    // 6. steps rising with an arrow: start free, go deeper
    steps: (
        <svg viewBox="0 0 48 48" aria-hidden="true" className="wu-svg wu-climb">
            <path className="wu-draw" pathLength="1" d="M5 41h10v-9h10v-9h10v-9h8" {...line} />
            <g className="wu-arrow">
                <path d="M9 26L27 8" {...accent} strokeWidth="2.4" />
                <path d="M19 8h8v8" {...accent} strokeWidth="2.4" />
            </g>
            <circle cx="10" cy="36.5" r="1.6" fill={A} />
        </svg>
    ),
};

const WhyUs = () => {
    const features = [
        {
            id: 1,
            title: "Research Through a CA's Eyes",
            description: "I check every stock the way a CA checks a set of accounts: earnings, debt and cash flow. If the numbers don't add up, the stock doesn't make the cut.",
            icon: ICONS.accounts
        },
        {
            id: 2,
            title: 'Every View Comes With a "Why"',
            description: "No blind calls. Each research view tells you the rationale, the logic for entry and exit, and the risks that could prove it wrong.",
            icon: ICONS.why
        },
        {
            id: 3,
            title: "Risk First, Returns Later",
            description: "Stop-losses and position sizing come before targets. Protecting your capital matters more than chasing the next big move.",
            icon: ICONS.shield
        },
        {
            id: 4,
            title: "No Hype. Ever.",
            description: 'No guaranteed returns, no "sure-shot" calls, no fake urgency. Just honest research from a SEBI Registered Research Analyst.',
            icon: ICONS.noHype
        },
        {
            id: 5,
            title: "Big News, Made Simple",
            description: "RBI policy, the Union Budget or results season: you get quick, plain-language breakdowns of what happened and why it matters.",
            icon: ICONS.news
        },
        {
            id: 6,
            title: "Learn Free, Go Deeper When Ready",
            description: "Start with free lessons on YouTube, Instagram and Telegram. When you want structured research, the paid Telegram group is there for you.",
            icon: ICONS.steps
        }
    ];

    return (
        <Section
            id="why-us"
            background="dark"
            className="why-us-section theme-dark"
        >
            <Reveal direction="up">
                <div className="section-header align-center">
                    <h2 className="section-title">What You Get Here</h2>
                    <p className="section-subtitle">Six things a WhatsApp tip will never give you.</p>
                </div>
            </Reveal>

            <div className="why-us-grid">
                {features.map((feature, index) => (
                    <Reveal
                        key={feature.id}
                        direction="up"
                        delay={(index % 3) + 1}
                        className="why-us-reveal-wrapper"
                    >
                        <div className="why-us-card">
                            <div className="card-white-circle">
                                <div className="card-icon-wrapper">
                                    <span className="wu-icon">{feature.icon}</span>
                                </div>
                                <h3 className="card-title">{feature.title}</h3>
                                <p className="card-description">{feature.description}</p>
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
};

export default WhyUs;
