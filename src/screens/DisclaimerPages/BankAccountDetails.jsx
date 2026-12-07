import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Reveal from '../../components/Reveal';
import '../Project.css';

// ---- UPI payment settings ----
// Put your UPI ID here (e.g. 'yathesht@hdfcbank'). The QR code and the tap-to-pay link
// are generated from it automatically. Leave empty to show a "coming soon" placeholder.
const UPI_ID = 'cayathesht@okhdfcbank';
const UPI_NAME = 'Yathesht Jain';
const UPI_LINK = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}&cu=INR`;

const BankAccountDetails = () => {
    return (
        <div className="bank-account-page">
            <div className="bank-account-container">

                {/* Header */}
                <Reveal direction="up" className="disclaimer-reveal">
                    <div className="bank-account-header">
                        <h1 className="bank-account-title">Bank Account Details</h1>
                    </div>
                </Reveal>

                {/* Main Content Grid */}
                <div className="bank-account-grid">
                    {/* Bank Details Card */}
                    <div className="bank-details-card">
                        <Reveal direction="up" delay={0.2} className="disclaimer-reveal">
                            <div className="bank-card-header">
                                <div className="bank-icon">🏦</div>
                                <h2>Account Information</h2>
                            </div>
                        </Reveal>

                        <div className="bank-details-list">
                            <Reveal direction="up" delay={0.3} className="disclaimer-reveal">
                                <div className="bank-detail-item">
                                    <span className="detail-label">Bank Name</span>
                                    <span className="detail-value">BANK OF INDIA</span>
                                </div>
                            </Reveal>
                            <div className="bank-detail-divider"></div>

                            <Reveal direction="up" delay={0.4} className="disclaimer-reveal">
                                <div className="bank-detail-item">
                                    <span className="detail-label">Account Number</span>
                                    <span className="detail-value">661310310000006</span>
                                </div>
                            </Reveal>
                            <div className="bank-detail-divider"></div>

                            <Reveal direction="up" delay={0.5} className="disclaimer-reveal">
                                <div className="bank-detail-item">
                                    <span className="detail-label">Account Name</span>
                                    <span className="detail-value">Yathesht Jain</span>
                                </div>
                            </Reveal>
                            <div className="bank-detail-divider"></div>

                            <Reveal direction="up" delay={0.6} className="disclaimer-reveal">
                                <div className="bank-detail-item">
                                    <span className="detail-label">IFSC Code</span>
                                    <span className="detail-value">BKID0006613</span>
                                </div>
                            </Reveal>
                            <div className="bank-detail-divider"></div>

                            <Reveal direction="up" delay={0.7} className="disclaimer-reveal">
                                <div className="bank-detail-item">
                                    <span className="detail-label">Account Type</span>
                                    <span className="detail-value">CURRENT A/C</span>
                                </div>
                            </Reveal>
                        </div>
                    </div>

                    {/* UPI QR card: scan on desktop, tap on mobile to open a UPI app */}
                    <div className="qr-code-card">
                        <Reveal direction="up" delay={0.8} className="disclaimer-reveal">
                            {UPI_ID ? (
                                <a href={UPI_LINK} className="qr-code-wrapper qr-code-link" aria-label={`Pay ${UPI_NAME} via UPI`}>
                                    <QRCodeSVG
                                        value={UPI_LINK}
                                        size={512}
                                        level="M"
                                        marginSize={0}
                                        fgColor="#173f4a"
                                        bgColor="#ffffff"
                                        className="qr-code-svg"
                                    />
                                </a>
                            ) : (
                                <div className="qr-code-wrapper">
                                    <div className="qr-placeholder">
                                        <div className="qr-placeholder-icon">📱</div>
                                        <p>UPI QR coming soon</p>
                                    </div>
                                </div>
                            )}
                        </Reveal>
                        {UPI_ID && (
                            <Reveal direction="up" delay={1.0} className="disclaimer-reveal">
                                <p className="qr-upi-id">UPI ID: <strong>{UPI_ID}</strong></p>
                            </Reveal>
                        )}
                    </div>
                </div>

                {/* Important Notes */}
                <div className="bank-notes-section">
                    <Reveal direction="up" delay={1.2} className="disclaimer-reveal">
                        <div className="note-card important-note">
                            <div className="note-icon">⚠️</div>
                            <div className="note-content">
                                <h3>Important Notice</h3>
                                <p>
                                    Direct payments made to the specified bank account without completing the KYC process
                                    and agreeing to the Terms & Conditions do not constitute the initiation of a subscription
                                    to the research services.
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal direction="up" delay={1.4} className="disclaimer-reveal">
                        <div className="note-card contact-note">
                            <div className="note-icon">📧</div>
                            <div className="note-content">
                                <h3>Before Making Payment</h3>
                                <p>
                                    Please contact me at{' '}
                                    <a href="mailto:cayathesht@gmail.com" className="email-link">
                                        cayathesht@gmail.com
                                    </a>
                                    {' '}before making any direct bank transfers.
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </div>
        </div>
    );
};

export default BankAccountDetails;
