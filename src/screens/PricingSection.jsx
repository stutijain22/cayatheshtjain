import React from 'react';
import { useNavigate } from 'react-router-dom';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { PLANS, GST, formatINRShort, saveCheckout } from '../data/plans';
import { useAuth } from '../components/AuthContext';
import { useToast } from '../components/ToastContext';
import './Project.css';
import './Pricing.css';

const MONTHS = { 'Yearly': 12, '6 Months': 6, '3 Months': 3 };
const perMonthCount = (pl) => MONTHS[pl.duration] || parseInt(pl.duration, 10) || 12;
// Price per day of the billing period (12 months = 365 days): the headline number on each card.
const perDay = (pl) => pl.price / Math.round((perMonthCount(pl) / 12) * 365);

const PricingSection = () => {
    const navigate = useNavigate();

    const choosePlan = (plan) => {
        saveCheckout({ planId: plan.id });
        navigate('/pan-verification', { state: { planId: plan.id } });
    };

    return (
        <Section id="pricing" background="light" className="pricing-section plx-section">
            <Reveal direction="up">
                <header className="plx-head">
                    <p className="plx-kicker">Research plans</p>
                    <h2 className="plx-title">Choose Your Research <em>Plan</em></h2>
                    <p className="plx-sub">The same honest, rationale-first research in every plan. You choose how deep you want to go.</p>
                </header>
            </Reveal>

            <div className="plx-grid">
                {PLANS.map((plan, i) => (
                    <Reveal key={plan.id} direction="up" delay={i + 1} className="plx-reveal">
                        <article className={`plx-card ${plan.badge ? 'is-featured' : ''}`} aria-label={`${plan.name} plan`}>
                            {plan.badge && <span className="plx-badge">{plan.badge}</span>}

                            <h3 className="plx-name">{plan.name}</h3>
                            {plan.tagline && <p className="plx-tagline">{plan.tagline}</p>}

                            <div className="plx-price">
                                <span className="plx-amount"><small>₹</small>{Math.round(perDay(plan)).toLocaleString('en-IN')}</span>
                                <span className="plx-per">/day</span>
                            </div>
                            <p className="plx-month">
                                {formatINRShort(plan.price)} for {perMonthCount(plan)} months
                            </p>

                            <button type="button" className="plx-cta" onClick={() => choosePlan(plan)}>
                                Choose {plan.name} <span aria-hidden="true">→</span>
                            </button>

                            <div className="plx-rule" aria-hidden="true" />

                            {plan.includes && <p className="plx-includes">{plan.includes}</p>}
                            <ul className="plx-features">
                                {plan.features.map((f) => (
                                    <li key={f}>
                                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </article>
                    </Reveal>
                ))}
            </div>

            <p className="plx-note">
                All plans are billed yearly · Delivered on Telegram &amp; WhatsApp
                {GST.enabled && <> · {Math.round(GST.rate * 100)}% GST added at checkout</>}
                {' '}· PAN-based KYC · Secure UPI / bank payment
            </p>
        </Section>
    );
};

export default PricingSection;
