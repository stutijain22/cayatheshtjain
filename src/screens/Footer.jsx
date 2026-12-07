import React, { Suspense, lazy, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import './Project.css';
import LazyVideo from '../components/LazyVideo';
import { SEBI_REG_NO } from '../data/registration';
import { SOCIAL_PROFILES } from '../data/social';

// The quiz pop-up's code loads only when someone opens it
const QuizModal = lazy(() => import('../components/quiz/QuizHub').then((m) => ({ default: m.QuizModal })));

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [quiz, setQuiz] = useState(null); // null | 'market-iq' | 'chart-challenge'
    const closeQuiz = useCallback(() => setQuiz(null), []);

    return (
        <footer className="footer-v4 ft-classy">
            <div className="ft-ornament" aria-hidden="true"><span>◇</span></div>
            <div className="container">
                {/* Main Row: Branding, Links, Connect */}
                <div className="footer-v4-main">
                    {/* Left: Branding & Contact */}
                    <div className="footer-v4-col branding-col">
                        <div className="footer-logo-brand-group">
                            <div className="footer-brand-text-block">
                                <h3 className="footer-zerodha-heading">
                                    Open an account with
                                    <span className="footer-zerodha-name">Zerodha</span>
                                </h3>
                                <a
                                    href="https://zerodha.com/open-account"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-zerodha-link"
                                    aria-label="Open an account with Zerodha (opens in a new tab)"
                                >
                                    <LazyVideo
                                        src="/footerLogoVide.mp4"
                                        className="footer-brand-video"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Middle: Signature (High Emphasis) */}
                    <div className="footer-v4-col signature-col">
                        <div className="footer-signature-wrap">
                            <Link to="/" className="footer-signature-link" aria-label="CA Yathesht Jain, go to the home page"
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                                <img src="/signature-footer.svg" alt="CA Yathesht Jain — Research Analyst" className="main-signature-img" />
                            </Link>
                            <div className="footer-reg-info-v4">
                                SEBI Reg. No. {SEBI_REG_NO}
                            </div>
                        </div>
                    </div>

                    {/* Right: Social Connect */}
                    <div className="footer-v4-col social-col-v4">
                        <h3 className="social-heading-v4">Connect With Us</h3>
                        <div className="social-pills-v4">
                            {[
                                {
                                    className: "pill-youtube",
                                    icon: <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                },
                                {
                                    className: "pill-telegram",
                                    icon: <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18.717-.962 4.084-1.362 5.441-.168.575-.532 1.139-1.071 1.139-.539 0-.853-.331-1.353-.66l-2.071-1.371-1.001.961c-.131.13-.241.241-.461.241-.221 0-.251-.1-.311-.291l-.811-2.611-2.311-.721c-.481-.151-.491-.481.1-.711l8.811-3.411c.411-.161.771.091.631.631z" />
                                },
                                {
                                    className: "pill-instagram",
                                    icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.209-1.791 4-4 4zm6.406-11845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                },
                                {
                                    className: "pill-x",
                                    icon: <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                }
                            ].map((social, index) => (
                                <a key={index} className={`${social.className} ft-social`}
                                    {...(SOCIAL_PROFILES[social.className.replace('pill-', '')]
                                        ? { href: SOCIAL_PROFILES[social.className.replace('pill-', '')], target: '_blank', rel: 'noopener noreferrer me' }
                                        : { href: '#', onClick: (e) => e.preventDefault() })}
                                    aria-label={social.className.replace('pill-', '').replace(/^\w/, (c) => c.toUpperCase())}>
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        {social.icon}
                                    </svg>
                                </a>
                            ))}
                        </div>

                        <div className="ft-quiz">
                            <span className="ft-quiz-candles" aria-hidden="true"><i /><i /><i /><i /></span>
                            <span className="ft-quiz-kicker">Test yourself · 2 min</span>
                            <span className="ft-quiz-title">How <em>market-ready</em> are you?</span>
                            <div className="ft-quiz-btns">
                                <button type="button" onClick={() => setQuiz('market-iq')}>Market IQ quiz</button>
                                <button type="button" onClick={() => setQuiz('chart-challenge')}>Chart challenge</button>
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="footer-v4-hr" />

                <nav className="footer-v4-legal ft-legal" aria-label="More links">
                    {[
                        { to: "/tools", label: "Free Tools" },
                        { to: "/bank-account-details", label: "Bank Account Details" },
                        { to: "/registered-research-analyst", label: "Registered Research Analyst" },
                        { to: "/code-of-conduct", label: "Code of Conduct" },
                        { to: "/complaints-data", label: "Complaints Data" },
                        { to: "/escalation-matrix", label: "Escalation Matrix" },
                        { to: "/general-disclaimer", label: "General Disclaimer" },
                        { to: "/investor-charter", label: "Investor Charter" },
                        { to: "/privacy-policy", label: "Privacy Policy" },
                        { to: "/standard-disclosures", label: "Standard Disclosures" },
                        { to: "/grievance-redressal", label: "Grievance Redressal" },
                        { to: "/terms-of-use", label: "Terms of Use" },
                        { to: "/refund", label: "Refund Policy" },
                        { to: "/mitc", label: "MITC", title: "Most Important Terms & Conditions" }
                    ].map((link) => (
                        <Link key={link.to} to={link.to} className="ft-link" title={link.title}>{link.label}</Link>
                    ))}
                    {[
                        { href: "https://smartodr.in", label: "SMART ODR" },
                        { href: "https://scores.sebi.gov.in", label: "SCORES" }
                    ].map((link) => (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="ft-link">{link.label}</a>
                    ))}
                </nav>

                <div className="footer-v4-regulatory ft-reg">
                    <p className="v4-compliance">Compliance officer: Yathesht Jain . Telephone number: +91 9636950969. E-mail address: cayathesht@gmail.com.</p>
                    <p className="v4-disclaimer">
                        Registration granted by SEBI & NISM certification in no way guarantee performance of the intermediary.
                        Investments are subject to market risks. Read all documents carefully.
                    </p>
                    <p className="v4-disclaimer">
                        <strong>SEBI Office Details:</strong> SEBI Bhavan BKC, Plot No.C4-A, ‘G’ Block, Bandra-Kurla Complex, Bandra (East), Mumbai – 400051, Maharashtra
                    </p>
                    <p className="v4-disclaimer">
                        Investment in securities market are subject to market risks. Read all related documents carefully before investing.
                    </p>
                </div>

                <div className="footer-v4-bottom ft-bottom">
                    <p>© {currentYear} Yathesht Jain. All Rights Reserved.</p>
                    <button
                        type="button"
                        className="ft-top"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        Back to top <span aria-hidden="true">↑</span>
                    </button>
                </div>
            </div>
            {quiz && (
                <Suspense fallback={null}>
                    <QuizModal open initial={quiz} onClose={closeQuiz} />
                </Suspense>
            )}
        </footer>
    );
};

export default Footer;
