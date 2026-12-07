import React from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import './Project.css';

// TODO: replace each `url` with your real profile link. Optionally add a
// `stat` (e.g. "50K+ Subscribers") to show an audience badge on the card.
const platforms = [
    {
        id: 'youtube',
        name: 'YouTube',
        tagline: 'In-depth video lessons',
        description: 'Market breakdowns, stock analysis and finance concepts explained step by step.',
        cta: 'Subscribe',
        url: 'https://www.youtube.com/',
        stat: '',
        icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    },
    {
        id: 'telegram',
        name: 'Telegram',
        tagline: 'Real-time market updates',
        description: 'Quick insights, research updates and announcements delivered straight to your phone.',
        cta: 'Join Channel',
        url: 'https://web.telegram.org/a/',
        stat: '',
        icon: <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18.717-.962 4.084-1.362 5.441-.168.575-.532 1.139-1.071 1.139-.539 0-.853-.331-1.353-.66l-2.071-1.371-1.001.961c-.131.13-.241.241-.461.241-.221 0-.251-.1-.311-.291l-.811-2.611-2.311-.721c-.481-.151-.491-.481.1-.711l8.811-3.411c.411-.161.771.091.631.631z" />
    },
    {
        id: 'instagram',
        name: 'Instagram',
        tagline: 'Bite-sized learning',
        description: 'Reels and carousels that make investing simple, one concept at a time.',
        cta: 'Follow',
        url: 'https://www.instagram.com/?hl=en',
        stat: '',
        icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    },
    {
        id: 'x',
        name: 'X (Twitter)',
        tagline: 'Daily market pulse',
        description: 'Short takes on market moves, results and trends as they happen.',
        cta: 'Follow',
        url: 'https://x.com/?lang=en',
        stat: '',
        icon: <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
    }
];

const EcosystemSection = () => {
    return (
        <Section id="ecosystem" className="ecosystem-section">
            <Reveal direction="up">
                <div className="section-header align-center">
                    <h2 className="section-title">
                        Beyond Courses —<br />
                        <span className="ecosystem-title-accent">A Complete Learning Ecosystem</span>
                    </h2>
                    <p className="section-subtitle">
                        Join millions across platforms. Learn, grow, and stay updated wherever you are.
                    </p>
                </div>
            </Reveal>

            <div className="ecosystem-grid">
                {platforms.map((p, index) => (
                    <Reveal key={p.id} direction="up" delay={index + 1} className="ecosystem-reveal-wrapper">
                        <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`ecosystem-card ecosystem-${p.id}`}
                            onClick={p.url === '#' ? (e) => e.preventDefault() : undefined}
                        >
                            <div className="ecosystem-icon">
                                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{p.icon}</svg>
                            </div>
                            {p.stat && <span className="ecosystem-stat">{p.stat}</span>}
                            <h3 className="ecosystem-name">{p.name}</h3>
                            <p className="ecosystem-tagline">{p.tagline}</p>
                            <p className="ecosystem-desc">{p.description}</p>
                            <span className="ecosystem-cta">
                                {p.cta}
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </span>
                        </a>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
};

export default EcosystemSection;
