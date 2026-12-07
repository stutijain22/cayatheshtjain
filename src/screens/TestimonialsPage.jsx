import React, { useCallback, useEffect, useState } from 'react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import './Project.css';
import './Testimonials.css';

// Testimonial artwork (each image already contains the review, rating and client name)
const BASE = [
    { id: 1, img: '/t1.webp', name: 'Chinmay Jain' },
    { id: 2, img: '/t2.webp', name: 'Kanika Bakshi' },
    { id: 3, img: '/t3.webp', name: 'Stuti Jain' },
    { id: 4, img: '/t4.webp', name: 'Diya Bakshi' },
    { id: 5, img: '/t5.webp', name: 'Aanchal Garg' },
];

const TestimonialsPage = () => {
    // Duplicate 3 times to ensure zero gaps on ultra-wide screens
    const testimonials = [...BASE, ...BASE, ...BASE];
    const [open, setOpen] = useState(null); // index into BASE, or null

    const close = useCallback(() => setOpen(null), []);
    const go = useCallback((d) => setOpen((i) => (i === null ? i : (i + d + BASE.length) % BASE.length)), []);

    useEffect(() => {
        if (open === null) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowRight') go(1);
            if (e.key === 'ArrowLeft') go(-1);
        };
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [open, close, go]);

    return (
        <Section
            id="testimonials"
            background="light"
            className="testimonials-section-wrapper theme-dark tm-section"
        >
            <div className="tm-watermark" aria-hidden="true">“</div>

            <Reveal direction="up">
                <div className="section-header align-center tm-header">
                    <span className="tm-eyebrow">Testimonials</span>
                    <h2 className="section-title tm-title">What Our <em>Clients</em> Say</h2>
                    <span className="tm-rule" aria-hidden="true" />
                    <p className="section-subtitle tm-sub">Real feedback from real traders</p>
                    <div className="tm-rating" aria-label="Rated 5.0 out of 5 by our clients">
                        <span className="tm-stars" aria-hidden="true">★★★★★</span>
                        <strong>5.0</strong>
                        <span className="tm-dot" aria-hidden="true" />
                        <span>Rated by our clients</span>
                    </div>
                </div>
            </Reveal>

            <Reveal direction="up" delay={1}>
                <div className="testimonials-slider-container tm-slider">
                    <div className="testimonials-track tm-track">
                        {testimonials.map((t, index) => (
                            <button
                                key={index}
                                type="button"
                                className="testimonial-card tm-card"
                                onClick={() => setOpen(index % BASE.length)}
                                aria-label={`Read ${t.name}'s review`}
                                tabIndex={index < BASE.length ? 0 : -1}
                            >
                                <span className="tm-frame">
                                    <img src={t.img} alt={`Review by ${t.name}`} className="testimonial-img" loading="lazy" />
                                </span>
                                <span className="tm-zoom" aria-hidden="true">Read review</span>
                            </button>
                        ))}
                    </div>
                </div>
            </Reveal>

            {open !== null && (
                <div className="tm-lightbox" role="dialog" aria-modal="true" aria-label={`Review by ${BASE[open].name}`} onClick={close}>
                    <div className="tm-lb-inner" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="tm-lb-close" onClick={close} aria-label="Close">✕</button>
                        <button type="button" className="tm-lb-nav prev" onClick={() => go(-1)} aria-label="Previous review">‹</button>
                        <div className="tm-lb-frame" key={open}>
                            <img src={BASE[open].img} alt={`Review by ${BASE[open].name}`} />
                        </div>
                        <button type="button" className="tm-lb-nav next" onClick={() => go(1)} aria-label="Next review">›</button>
                        <p className="tm-lb-caption">{BASE[open].name} <span>· {open + 1} / {BASE.length}</span></p>
                    </div>
                </div>
            )}
        </Section>
    );
};

export default TestimonialsPage;
