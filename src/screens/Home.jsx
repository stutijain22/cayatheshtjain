import React, { useEffect, useRef } from 'react';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import './Project.css';
import './Landing.css';

const HEADLINE = ['Grow', 'your', 'financial', 'health'];


const TRUST = [
    {
        label: 'SEBI Registered RA',
        icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
    },
    {
        label: 'Chartered Accountant',
        icon: <><path d="M22 10 12 5 2 10l10 5 10-5z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
    },
    {
        label: '7+ Years in Markets',
        icon: <><polyline points="3 17 9 11 13 15 21 7" /><polyline points="15 7 21 7 21 13" /></>,
    },
];

const Home = () => {
    const svgRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (svgRef.current) {
                const lines = svgRef.current.querySelectorAll('.line');
                lines.forEach(el => el.classList.add('complete'));
            }
        }, 4000);

        return () => clearTimeout(timer);
    }, []);

    const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    return (
        <div className="video-container" id="home">
            <video className="bg-video" autoPlay muted loop playsInline preload="auto" poster="/posters/arrowVideo.webp">
                <source src="/arrowVideo.mp4" type="video/mp4" />
            </video>

            <div className="hero">
                <Reveal direction="up" className="hero-center">
                    <h1 className="slide-in-text lp-headline" aria-label={HEADLINE.join(' ')}>
                        {HEADLINE.map((w, i) => (
                            <span key={w} className="lp-word" style={{ animationDelay: `${0.2 + i * 0.18}s` }} aria-hidden="true">{w}</span>
                        ))}
                    </h1>
                    <Button
                        variant="primary"
                        className="journey-btn lp-cta"
                        onClick={() => scrollTo('pricing')}
                    >
                        Start your journey
                    </Button>

                    <ul className="lp-trust" aria-label="Credentials">
                        {TRUST.map((t, i) => (
                            <li key={t.label} className="lp-trust-pill" style={{ animationDelay: `${1.1 + i * 0.15}s` }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{t.icon}</svg>
                                {t.label}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>

            <button type="button" className="lp-scroll-cue" onClick={() => scrollTo('know-your-ra')} aria-label="Scroll to learn more">
                <span className="lp-mouse"><span className="lp-wheel" /></span>
            </button>
        </div>
    );
};

export default Home;
