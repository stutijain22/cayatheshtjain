import React from 'react';
import Reveal from '../../components/Reveal';
import '../Project.css';

const RA_NAME = 'Yathesht Jain';
const SITE_URL = 'https://cayatheshtjain.com/';
const EFFECTIVE_DATE = '21 August 2025';
const ADDRESS = 'Plot No 141, Sidhant Complex, Street No 6, Barkat Nagar, Tonk Phatak, Jaipur, Rajasthan 302015, India';
const EMAIL = 'cayathesht@gmail.com';
const PHONE = '+91 9636950969';

const linkStyle = { color: 'var(--secondary)', fontWeight: 600 };
const h2Style = { fontSize: '1.3rem', color: 'var(--primary)', marginBottom: '0.8rem' };
const blockStyle = { marginBottom: '2rem' };
const listStyle = { paddingLeft: '1.25rem', margin: 0, listStyle: 'disc' };
const itemStyle = { marginBottom: '0.5rem' };

const Clause = ({ title, delay, children }) => (
    <Reveal direction="up" delay={delay} className="disclaimer-reveal">
        <div style={blockStyle}>
            <h2 style={h2Style}>{title}</h2>
            {children}
        </div>
    </Reveal>
);

const TermsOfUse = () => {
    const name = <strong>{RA_NAME}</strong>;

    return (
        <div className="rra-page">
            <div className="rra-container">
                {/* Header */}
                <Reveal direction="up" className="disclaimer-reveal">
                    <div className="rra-header">
                        <h1 className="rra-title">Terms of Use</h1>
                        <p className="rra-subtitle">Governing your access and use of our platform</p>
                    </div>
                </Reveal>

                {/* Main Content Card */}
                <div className="rra-card primary-card">
                    <div className="rra-address-content" style={{ textAlign: 'left', lineHeight: '1.8' }}>

                        <Reveal direction="up" delay={0.1} className="disclaimer-reveal">
                            <p style={{ marginBottom: '1rem' }}>
                                Welcome to {name} (hereafter "{RA_NAME}", "we", "us" or "our"). These Terms of Use govern
                                your access to and use of our website at{' '}
                                <a href={SITE_URL} target="_blank" rel="noopener noreferrer" style={linkStyle}>{SITE_URL}</a>,
                                together with our research reports, value-added services and related offerings (the
                                "Services") provided on or through our technology platforms, including this website (the
                                "Platform").
                            </p>
                            <p style={{ marginBottom: '2rem' }}>
                                By accessing or using the Platform, you agree to be bound by these Terms of Use. These terms
                                are effective from <strong>{EFFECTIVE_DATE}</strong>. How we handle your personal data is
                                explained in our <a href="/privacy-policy" style={linkStyle}>Privacy Policy</a>.
                            </p>
                        </Reveal>

                        <Clause title="1. Intellectual Property" delay={0.2}>
                            <p style={{ marginBottom: '0.8rem' }}>
                                All content on the Platform, including text, graphics, logos, images, audio clips, video clips,
                                research reports and software, is the property of {name} or its licensors and is protected by
                                applicable intellectual property laws.
                            </p>
                            <p>
                                You may not use, reproduce, distribute, modify or create derivative works from any of this
                                content without our prior written consent.
                            </p>
                        </Clause>

                        <Clause title="2. User Conduct" delay={0.3}>
                            <p style={{ marginBottom: '0.6rem' }}>When using the Platform, you agree to:</p>
                            <ul style={listStyle}>
                                <li style={itemStyle}>Comply with all applicable laws and regulations.</li>
                                <li style={itemStyle}>Use the Platform only for lawful purposes and in a way that does not infringe the rights of others.</li>
                                <li style={itemStyle}>Not do anything that could damage, disable, overburden or impair the Platform, or interfere with anyone else's use and enjoyment of it.</li>
                            </ul>
                        </Clause>

                        <Clause title="3. Links to Third-Party Websites" delay={0.35}>
                            <p>
                                The Platform may contain links to third-party websites that are not owned or controlled by us.
                                We have no control over, and accept no responsibility for, the content, privacy policies or
                                practices of those websites. You access them at your own risk, and we encourage you to review
                                their terms and policies.
                            </p>
                        </Clause>

                        <Clause title="4. Disclaimer of Warranties" delay={0.4}>
                            <p style={{ marginBottom: '0.8rem' }}>
                                The Platform and our research services are provided on an "as is" and "as available" basis,
                                without warranties of any kind, express or implied. We do not warrant that the Platform will
                                be error-free, uninterrupted, or free of viruses or other harmful components.
                            </p>
                            <p>
                                Investments in the securities market are subject to market risks, and there is no assurance
                                or guarantee of returns.
                            </p>
                        </Clause>

                        <Clause title="5. Limitation of Liability" delay={0.45}>
                            <p>
                                To the fullest extent permitted by law, {name} and its affiliates, officers, employees and
                                agents shall not be liable for any indirect, incidental, special, consequential or punitive
                                damages, including loss of profits, data, use, goodwill or other intangible losses, arising
                                out of or in connection with your access to or use of the Platform and the Services.
                            </p>
                        </Clause>

                        <Clause title="6. Access and Fees" delay={0.5}>
                            <p>
                                We reserve the right, at our sole discretion, to deny any user access to the Platform or any
                                part of it, without notice or giving reasons. We also reserve the right to charge fees for any
                                of our Services at any time.
                            </p>
                        </Clause>

                        <Clause title="7. Personal Use Only" delay={0.55}>
                            <p>
                                You agree to use the Services strictly for your own personal purposes. You may not copy,
                                modify, distribute, transmit or publish any information obtained through the Platform. By
                                viewing the Platform, you accept this condition. Any unauthorised use is unlawful and may
                                attract civil or criminal penalties.
                            </p>
                        </Clause>

                        <Clause title="8. Changes to These Terms" delay={0.6}>
                            <p>
                                We may update or modify these Terms of Use at any time without prior notice. Your continued
                                use of the Platform after any change means you accept the updated terms.
                            </p>
                        </Clause>

                        <Reveal direction="up" delay={0.65} className="disclaimer-reveal">
                            {/* Contact Us */}
                            <div style={{ marginTop: '1rem', paddingTop: '2rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                                <h2 style={{ ...h2Style, marginBottom: '1rem' }}>9. Contact Us</h2>
                                <p style={{ marginBottom: '1rem' }}>If you have any questions or concerns about these Terms of Use, please contact us:</p>
                                <p style={{ marginBottom: '0.4rem' }}><strong>Email:</strong> <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a></p>
                                <p style={{ marginBottom: '0.4rem' }}><strong>Compliance Email:</strong> <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a></p>
                                <p style={{ marginBottom: '0.4rem' }}><strong>Phone:</strong> <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={linkStyle}>{PHONE}</a></p>
                                <p><strong>Address:</strong> {ADDRESS}</p>
                            </div>
                        </Reveal>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsOfUse;
