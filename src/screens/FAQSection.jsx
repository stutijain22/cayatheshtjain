import React, { useState } from 'react';
import Section from '../components/Section';
import FAQItem from '../components/FAQItem';
import Reveal from '../components/Reveal';
import './Project.css';
import LazyVideo from '../components/LazyVideo';
import { FAQS } from '../data/faqs';

// How many questions show before "Show all".
const VISIBLE_FAQS = 6;

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);
    const [showAll, setShowAll] = useState(false);

    // Smooth-scroll up to the Plans section (the link still works without JS).
    const goToPlans = (e) => {
        const el = document.getElementById('pricing');
        if (!el) return;
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };


    const handleToggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="video-container faq-video-container" id="faqs">
            <LazyVideo className="bg-video" src="/qaVideo.mp4" poster="/posters/qaVideo.webp" />

            <div className="faq-content-wrapper">
                <div className="container">
                    <Reveal direction="up">
                        <div className="section-header align-center">
                            <h2 className="section-title" style={{ color: '#fff' }}>Frequently Asked Questions</h2>
                            <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Find answers to common questions about our services</p>
                        </div>
                    </Reveal>
                    <div className="faq-list" id="faq-list">
                        {/* All answers stay in the page (for Google and AI search); extras are just hidden until "Show all". */}
                        {FAQS.map((faq, index) => (
                            <Reveal
                                key={index}
                                direction="up"
                                delay={(index % 4) + 1}
                                className={!showAll && index >= VISIBLE_FAQS ? 'faq-extra-hidden' : ''}
                            >
                                <FAQItem
                                    question={faq.question}
                                    answer={faq.cta === 'plans' ? (
                                        <>
                                            <p>{faq.answer}</p>
                                            <a href="#pricing" className="faq-cta" onClick={goToPlans}>
                                                Compare the plans <span aria-hidden="true">→</span>
                                            </a>
                                        </>
                                    ) : faq.answer}
                                    isOpen={openIndex === index}
                                    onToggle={() => handleToggle(index)}
                                />
                            </Reveal>
                        ))}
                    </div>
                    {FAQS.length > VISIBLE_FAQS && (
                        <div className="faq-more">
                            <button
                                type="button"
                                className="faq-more-btn"
                                aria-expanded={showAll}
                                aria-controls="faq-list"
                                onClick={() => {
                                    if (showAll && openIndex >= VISIBLE_FAQS) setOpenIndex(null);
                                    setShowAll(!showAll);
                                }}
                            >
                                {showAll ? 'Show fewer questions' : `Show all ${FAQS.length} questions`}
                                <svg viewBox="0 0 20 20" aria-hidden="true" className={showAll ? 'up' : ''}><path d="M5 7.5l5 5 5-5" /></svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FAQSection;
