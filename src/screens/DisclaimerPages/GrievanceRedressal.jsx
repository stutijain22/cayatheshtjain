import React from 'react';
import Reveal from '../../components/Reveal';
import '../Project.css';

const RA_NAME = 'Yathesht Jain';
const ADDRESS = 'Plot No 141, Sidhant Complex, Street No 6, Barkat Nagar, Tonk Phatak, Jaipur, Rajasthan 302015, India';
const EMAIL = 'cayathesht@gmail.com';
const PHONE = '+91 9636950969';

const SCORES_URL = 'https://scores.sebi.gov.in';
const SMARTODR_URL = 'https://smartodr.in/login';

const linkStyle = { color: 'var(--secondary)', fontWeight: 600 };
const sectionStyle = { marginTop: '2.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '2rem' };
const headingStyle = { color: 'var(--primary)', marginBottom: '1rem' };
const listStyle = { paddingLeft: '1.25rem', margin: 0, listStyle: 'disc' };
const itemStyle = { marginBottom: '0.6rem' };
const stepStyle = { marginBottom: '1.25rem' };
const stepLabel = { display: 'inline-block', color: 'var(--secondary)', fontWeight: 700, marginRight: '0.4rem' };

const Ext = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{children}</a>
);

const GrievanceRedressal = () => {
    const name = <strong>{RA_NAME}</strong>;

    return (
        <div className="rra-page">
            <div className="rra-container">
                {/* Header */}
                <Reveal direction="up" className="disclaimer-reveal">
                    <div className="rra-header">
                        <h1 className="rra-title">Grievance Redressal</h1>
                        <p className="rra-subtitle">Our commitment to resolving your concerns effectively</p>
                    </div>
                </Reveal>

                {/* Main Content Card */}
                <div className="rra-card primary-card">
                    <div className="rra-address-content" style={{ textAlign: 'left', lineHeight: '1.8' }}>

                        <Reveal direction="up" delay={0.1} className="disclaimer-reveal">
                            <p style={{ marginBottom: '1.5rem', fontWeight: '600' }}>
                                Here are the steps a client can follow in case of grievance or feedback:
                            </p>
                        </Reveal>

                        {/* Step 1 */}
                        <Reveal direction="up" delay={0.2} className="disclaimer-reveal">
                            <div style={stepStyle}>
                                <p style={{ marginBottom: '1rem' }}>
                                    <span style={stepLabel}>Step 1:</span>
                                    If you are not satisfied with our services and would like to lodge a complaint, we request
                                    you to first speak to our representative / consultant from the Research Analyst department,
                                    who is your point of contact. Your complaint will be resolved on a best-efforts basis within
                                    7 business working days of receipt.
                                </p>
                                <p style={{ marginBottom: '1rem' }}>
                                    You can reach the representative / consultant by phone on <strong>{PHONE}</strong>, or send
                                    your complaint in writing or by email to{' '}
                                    <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a>.
                                </p>
                                <p>
                                    Compliance Officer of the Research Analyst:
                                    <br /><strong>Name:</strong> {RA_NAME}
                                    <br /><strong>Address:</strong> {ADDRESS}
                                    <br /><strong>E-mail ID:</strong> <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a>
                                    <br /><strong>Phone No.:</strong> {PHONE}
                                </p>
                            </div>
                        </Reveal>

                        {/* Step 2 */}
                        <Reveal direction="up" delay={0.3} className="disclaimer-reveal">
                            <p style={stepStyle}>
                                <span style={stepLabel}>Step 2:</span>
                                We will try to resolve your complaint within 21 days of receipt. We will first clarify the
                                nature of the complaint, then investigate it and send you a full written response.
                            </p>
                        </Reveal>

                        {/* Step 3 */}
                        <Reveal direction="up" delay={0.4} className="disclaimer-reveal">
                            <p style={stepStyle}>
                                <span style={stepLabel}>Step 3:</span>
                                If you are still not satisfied with the response or the way your complaint was handled, please
                                write to {name}, Principal Officer, at{' '}
                                <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a> with full details of your
                                complaint. {name} will get in touch with you at the earliest.
                            </p>
                        </Reveal>

                        {/* Step 4 */}
                        <Reveal direction="up" delay={0.5} className="disclaimer-reveal">
                            <div style={stepStyle}>
                                <p style={{ marginBottom: '1rem' }}>
                                    <span style={stepLabel}>Step 4:</span>
                                    If your complaint is not resolved within 21 days, you may refer it to the regulator, the
                                    Securities and Exchange Board of India (SEBI). Complaints can be lodged online on SEBI's
                                    SCORES portal at <Ext href={SCORES_URL}>scores.sebi.gov.in</Ext>, or by writing to any
                                    SEBI office.
                                </p>
                                <p>
                                    For queries, feedback or assistance, you may call the SEBI Toll-Free Helpline:{' '}
                                    <strong>1800 22 7575</strong> / <strong>1800 266 7575</strong>.
                                </p>
                            </div>
                        </Reveal>

                        {/* SCORES / RAASB */}
                        <Reveal direction="up" delay={0.6} className="disclaimer-reveal">
                            <div style={sectionStyle}>
                                <h2 className="section-title-small" style={headingStyle}>
                                    Mode of Filing a Complaint on SCORES or with the Research Analyst Administration and
                                    Supervisory Body (RAASB)
                                </h2>
                                <p style={{ marginBottom: '1rem' }}>
                                    <strong>SCORES 2.0</strong> is SEBI's web-based, centralised grievance redressal system for
                                    the time-bound redress of investor grievances:{' '}
                                    <Ext href={SCORES_URL}>https://scores.sebi.gov.in</Ext>
                                </p>
                                <p style={{ marginBottom: '0.6rem', fontWeight: 600 }}>
                                    Two-level review for a complaint / grievance against a Research Analyst:
                                </p>
                                <ul style={listStyle}>
                                    <li style={itemStyle}><strong>First review:</strong> by the designated body (RAASB).</li>
                                    <li style={itemStyle}><strong>Second review:</strong> by SEBI.</li>
                                </ul>
                            </div>
                        </Reveal>

                        {/* SMART ODR */}
                        <Reveal direction="up" delay={0.7} className="disclaimer-reveal">
                            <div style={sectionStyle}>
                                <h2 className="section-title-small" style={headingStyle}>Online Dispute Resolution (SMART ODR)</h2>
                                <p>
                                    If you are not satisfied with the resolution provided by us, or with the outcome on SCORES,
                                    you can file your complaint on the SMART ODR platform for resolution through online
                                    conciliation or arbitration: <Ext href={SMARTODR_URL}>https://smartodr.in</Ext>
                                </p>
                            </div>
                        </Reveal>

                        {/* Physical complaints */}
                        <Reveal direction="up" delay={0.8} className="disclaimer-reveal">
                            <div style={{ background: 'rgba(43, 103, 119, 0.03)', padding: '1.5rem', borderRadius: '12px', marginTop: '2rem' }}>
                                <p style={{ marginBottom: '0.5rem', fontWeight: '600' }}>With regard to physical complaints, investors may send their complaints to:</p>
                                <address style={{ fontStyle: 'normal', lineHeight: '1.6' }}>
                                    Office of Investor Assistance and Education,<br />
                                    Securities and Exchange Board of India,<br />
                                    SEBI Bhavan, Plot No. C4-A, ‘G’ Block,<br />
                                    Bandra-Kurla Complex, Bandra (E),<br />
                                    Mumbai – 400 051.
                                </address>
                            </div>
                        </Reveal>

                        {/* Contact Details */}
                        <Reveal direction="up" delay={0.9} className="disclaimer-reveal">
                            <div style={sectionStyle}>
                                <h2 className="section-title-small" style={headingStyle}>Contact Details</h2>
                                <p style={{ marginBottom: '0.6rem' }}>
                                    <strong>Email:</strong> <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a>
                                </p>
                                <p style={{ marginBottom: '0.6rem' }}>
                                    <strong>Phone:</strong>{' '}
                                    <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={linkStyle}>{PHONE}</a>
                                </p>
                                <p><strong>Address:</strong> {ADDRESS}</p>
                            </div>
                        </Reveal>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrievanceRedressal;
