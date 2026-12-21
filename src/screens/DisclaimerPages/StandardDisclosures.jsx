import React from 'react';
import Reveal from '../../components/Reveal';
import '../Project.css';
import { SEBI_REG_NO, SEBI_REG_DATE, SEBI_REG_VALIDITY } from '../../data/registration';

const RA_NAME = 'Yathesht Jain';
const REG_NO = SEBI_REG_NO;
const REG_DATE = SEBI_REG_DATE;
const ADDRESS = 'Plot No 141, Sidhant Complex, Street No 6, Barkat Nagar, Tonk Phatak, Jaipur, Rajasthan 302015, India';
const EMAIL = 'cayathesht@gmail.com';
const PHONE = '+91 9636950969';

const sectionStyle = { marginBottom: '2.5rem', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '2rem' };
const headingStyle = { color: 'var(--primary)', marginBottom: '1rem' };
const listStyle = { paddingLeft: '1.25rem', margin: 0, listStyle: 'disc' };
const itemStyle = { marginBottom: '0.6rem' };

const Section = ({ title, first = false, delay, children }) => (
    <Reveal direction="up" delay={delay} className="disclaimer-reveal">
        <div style={first ? { marginBottom: '2.5rem' } : sectionStyle}>
            <h2 className="section-title-small" style={headingStyle}>{title}</h2>
            {children}
        </div>
    </Reveal>
);

const Bullets = ({ items }) => (
    <ul style={listStyle}>
        {items.map((text, i) => <li key={i} style={itemStyle}>{text}</li>)}
    </ul>
);

const StandardDisclosures = () => {
    const name = <strong>{RA_NAME}</strong>;

    return (
        <div className="rra-page">
            <div className="rra-container">
                {/* Header */}
                <Reveal direction="up" className="disclaimer-reveal">
                    <div className="rra-header">
                        <h1 className="rra-title">Standard Disclosures</h1>
                        <p className="rra-subtitle">Transparency and integrity in our research services</p>
                    </div>
                </Reveal>

                {/* Main Content Card */}
                <div className="rra-card primary-card">
                    <div className="rra-address-content" style={{ textAlign: 'left', lineHeight: '1.8' }}>

                        <Section title="About the Research Analyst" first delay={0.1}>
                            <p style={{ marginBottom: '1rem' }}>
                                {name}, Proprietor of {name}, is a SEBI-registered Research Analyst with registered
                                office at {ADDRESS}.
                            </p>
                            <p>
                                {name} is registered with the Securities and Exchange Board of India (SEBI) as an
                                Individual Research Analyst under Registration Number <strong>{REG_NO}</strong> on {REG_DATE}{' '}
                                (validity: {SEBI_REG_VALIDITY.toLowerCase()}), and provides Research Analyst services to clients.
                            </p>
                        </Section>

                        <Section title="Educational Background" delay={0.2}>
                            <p>
                                {name} is a Chartered Accountant (CA) and has been actively engaged in the field of trading
                                and investing in the equity markets for the last 7 years. His professional background in
                                finance and accounting, combined with this hands-on market experience, forms the foundation
                                of his research approach.
                            </p>
                        </Section>

                        <Section title="Business Activities" delay={0.3}>
                            <p style={{ marginBottom: '1rem' }}>
                                {name} is engaged in the business of providing research services in the Indian equity
                                markets as a SEBI-registered Individual Research Analyst. His research follows a
                                "Double Engine" approach that combines fundamental analysis of a company's business and
                                financials with technical analysis of price trends and momentum.
                            </p>
                            <p style={{ marginBottom: '0.8rem' }}>His research services include:</p>
                            <Bullets items={[
                                'Research recommendations on listed equity shares for investment and swing-trading opportunities with a medium-term outlook.',
                                'Detailed research reports setting out the rationale for each recommendation, along with entry levels, targets and stop-loss levels.',
                                'Buy and sell alerts, and market updates and insights, shared with subscribers.',
                                'Educational content to help investors build a disciplined, informed approach to the markets.',
                            ]} />
                            <p style={{ marginTop: '1rem' }}>
                                Research services are offered through three annual subscription plans (Core, Pro and
                                Elite), and updates are delivered via Telegram and WhatsApp.
                            </p>
                        </Section>

                        <Section title="Disciplinary History" delay={0.4}>
                            <p>There are no outstanding litigations and no disciplinary history against {name}.</p>
                        </Section>

                        <Section title="Terms and Conditions" delay={0.5}>
                            <Bullets items={[
                                'Due care and diligence have been exercised to ensure that the information in the research is correct and authentic, for both current and historical data. However, its accuracy or completeness is not guaranteed.',
                                'Opinions expressed reflect the research as on the date of the report and may change without prior notice.',
                                <>{name} does not accept any liability arising from the use of the research reports or the information contained in them.</>,
                                'Recipients should rely on their own judgement and seek independent professional advice before acting on any recommendation.',
                                <>{name} shall not be responsible for any loss arising from an inadvertent error in the information, views or opinions expressed.</>,
                            ]} />
                        </Section>

                        <Section title="Conflict of Interest Disclosure" delay={0.6}>
                            <p style={{ marginBottom: '0.8rem' }}>{name} and his associates, including relatives:</p>
                            <Bullets items={[
                                'Do not hold any financial interest in the company covered in the research.',
                                'Do not hold actual or beneficial ownership of more than 1% in the company covered in the research.',
                                'Do not have any material conflict of interest that would compromise the independence of the research.',
                            ]} />
                        </Section>

                        <Section title="Independence of Research" delay={0.7}>
                            <Bullets items={[
                                <>{name} and his associates are not associated with any other intermediary and have not received any brokerage or commission from any third party.</>,
                                'No compensation has been received from the company covered in the research in the past twelve months.',
                                'Have not managed or co-managed any public offering of securities of the company covered in the research in the past twelve months.',
                                'Have not served as an officer, director or employee of the company covered in the research, and have not been engaged in market-making activity for it.',
                            ]} />
                        </Section>

                        <Section title="Responsibility & Advice to Investors" delay={0.8}>
                            <Bullets items={[
                                'Facts in the research reports are obtained from sources believed to be reliable. Investors are strongly advised to independently evaluate market conditions and risks before making any investment decision.',
                                <>{name} may use Artificial Intelligence (AI) tools in the course of providing research services.</>,
                            ]} />
                        </Section>

                        <Section title="Contact Details" delay={0.9}>
                            <p style={{ marginBottom: '0.6rem' }}>
                                <strong>Email:</strong>{' '}
                                <a href={`mailto:${EMAIL}`} style={{ color: 'var(--secondary)' }}>{EMAIL}</a>
                            </p>
                            <p style={{ marginBottom: '0.6rem' }}>
                                <strong>Phone:</strong>{' '}
                                <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={{ color: 'var(--secondary)' }}>{PHONE}</a>
                            </p>
                            <p><strong>Address:</strong> {ADDRESS}</p>
                        </Section>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default StandardDisclosures;
