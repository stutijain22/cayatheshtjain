import React from 'react';
import Reveal from '../../components/Reveal';
import '../Project.css';
import { SEBI_REG_NO } from '../../data/registration';

const RA_NAME = 'Yathesht Jain';
const REG_NO = SEBI_REG_NO;
const EMAIL = 'cayathesht@gmail.com';
const PHONE = '+91 9636950969';
const SCORES_URL = 'https://scores.sebi.gov.in';
const SMARTODR_URL = 'https://smartodr.in';

const linkStyle = { color: 'var(--secondary)', fontWeight: 600 };
const olStyle = { paddingLeft: '1.5rem', margin: 0, listStyle: 'decimal', display: 'flex', flexDirection: 'column', gap: '1rem' };
const subStyle = { paddingLeft: '1.25rem', marginTop: '0.6rem', listStyle: 'disc', display: 'flex', flexDirection: 'column', gap: '0.5rem' };
const noteBox = { background: 'rgba(82, 171, 152, 0.05)', padding: '1rem 1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--primary)', marginTop: '0.6rem' };

const Ext = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>{children}</a>
);
const Mail = () => <a href={`mailto:${EMAIL}`} style={linkStyle}>{EMAIL}</a>;

const MITC = () => {
    const ra = <strong>{RA_NAME}</strong>;

    const clauses = [
        <>These terms and conditions, and the consent given on them, are for the research services provided by the
            Research Analyst (RA). The RA cannot execute or carry out any trade (purchase or sale transaction) on behalf
            of the client. Clients are therefore advised not to permit the RA to execute any trade on their behalf.</>,

        <>The fee charged by the RA to the client will be subject to the maximum amount prescribed by SEBI / the
            Research Analyst Administration and Supervisory Body (RAASB) from time to time (applicable only to
            individual and HUF clients).
            <div style={noteBox}>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Note:</p>
                <ul style={{ ...subStyle, marginTop: 0 }}>
                    <li>The current fee limit is <strong>Rs 1,51,000/-</strong> per annum per family of client for all research services of the RA.</li>
                    <li>The fee limit does not include statutory charges.</li>
                    <li>The fee limits do not apply to non-individual clients or accredited investors.</li>
                </ul>
            </div>
        </>,

        <>The RA may charge fees in advance if the client agrees to it. Such advance shall not exceed the period
            stipulated by SEBI, which is presently <strong>one year</strong>. In case of premature termination of the
            RA services by either the client or the RA, the client shall be entitled to seek a refund of proportionate
            fees for the unexpired period only.</>,

        <>Fees to the RA may be paid by the client through any of the specified modes, such as cheque, online bank
            transfer, UPI, etc. <strong>Cash payment is not allowed.</strong> Optionally, the client can make payments
            through the Centralized Fee Collection Mechanism (CeFCoM) managed by BSE Limited (the currently recognised
            RAASB).</>,

        <>The RA is required to abide by the applicable regulations, circulars and directions specified by SEBI and
            RAASB from time to time in relation to the disclosure and mitigation of any actual or potential conflict of
            interest. The RA will endeavour to promptly inform the client of any conflict of interest that may affect
            the services being rendered to the client.</>,

        <>Any assured, guaranteed or fixed-returns schemes, or any other schemes of a similar nature, are prohibited
            by law. No scheme of this nature shall be offered to the client by the RA.</>,

        <>The RA cannot guarantee returns, profits, accuracy, or risk-free investments from the use of the RA's
            research services. All opinions, projections and estimates of the RA are based on the analysis of
            available data under certain assumptions, as of the date of preparation or publication of the research
            report.</>,

        <>Any investment made based on the recommendations in research reports is subject to market risks, and
            recommendations do not provide any assurance of returns. There is no recourse to claim any losses incurred
            on investments made based on the recommendations in the research report. Any reliance placed on the
            research report provided by the RA shall be as per the client's own judgement and assessment of the
            conclusions contained in the research report.</>,

        <>SEBI registration, enlistment with RAASB, and NISM certification do not guarantee the performance of the
            RA or provide any assurance of returns to the client.</>,

        <>For any grievances:
            <ul style={subStyle}>
                <li>
                    <strong>Step 1:</strong> The client should first contact the RA using the details on its website,
                    or the following contact details: <Mail />. In case of any grievance related to services
                    (including non-receipt of research reports or deficiency in services), the client may write to the
                    RA at the above email. If the grievance is not resolved, it may be escalated to the designated
                    grievance officer. All grievances shall be addressed within <strong>7 (seven) business days</strong>,
                    or as per the latest SEBI RA Regulations.
                    <br /><strong>Compliance Officer:</strong> {RA_NAME} · <Mail /> · {PHONE}
                </li>
                <li>
                    <strong>Step 2:</strong> If the resolution is unsatisfactory, the client can lodge the grievance
                    with SEBI on the SCORES platform at <Ext href={SCORES_URL}>www.scores.sebi.gov.in</Ext>.
                </li>
                <li>
                    <strong>Step 3:</strong> The client may also consider Online Dispute Resolution through the Smart
                    ODR platform at <Ext href={SMARTODR_URL}>https://smartodr.in</Ext>.
                </li>
            </ul>
        </>,

        <>Clients are required to keep their contact details, including email ID and mobile number, updated with the
            RA at all times.</>,

        <>The RA shall never ask for the client's login credentials or OTPs for the client's trading account, demat
            account or bank account. Never share such information with anyone, including the RA.</>,
    ];

    return (
        <div className="rra-page">
            <div className="rra-container">
                {/* Header */}
                <Reveal direction="up" className="disclaimer-reveal">
                    <div className="rra-header">
                        <h1 className="rra-title">Most Important Terms & Conditions</h1>
                        <p className="rra-subtitle">Key terms for our research services</p>
                    </div>
                </Reveal>

                {/* Main Content Card */}
                <div className="rra-card primary-card">
                    <div className="rra-address-content" style={{ textAlign: 'left', lineHeight: '1.8' }}>

                        <Reveal direction="up" delay={0.1} className="disclaimer-reveal">
                            <p style={{ marginBottom: '1.5rem' }}>
                                {ra} ("Research Analyst") is registered with the Securities and Exchange Board of India
                                (SEBI) as a Research Analyst under Registration No. <strong>{REG_NO}</strong>.
                            </p>
                        </Reveal>

                        <ol style={olStyle}>
                            {clauses.map((c, i) => (
                                <Reveal key={i} direction="up" delay={Math.min(0.15 + i * 0.05, 0.6)} className="disclaimer-reveal">
                                    <li>{c}</li>
                                </Reveal>
                            ))}
                        </ol>

                        <Reveal direction="up" delay={0.6} className="disclaimer-reveal">
                            <div style={{ marginTop: '2.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '2rem' }}>
                                <h2 style={{ fontSize: '1.3rem', color: 'var(--primary)', marginBottom: '1rem' }}>Contact Details</h2>
                                <p style={{ marginBottom: '0.4rem' }}><strong>Email:</strong> <Mail /></p>
                                <p><strong>Phone:</strong> <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={linkStyle}>{PHONE}</a></p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MITC;
