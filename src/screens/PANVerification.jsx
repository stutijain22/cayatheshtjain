import React, { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getPlan, saveCheckout, loadCheckout, formatINRShort, INDIAN_STATES } from '../data/plans';
import DatePicker from '../components/DatePicker';
import './Kyc.css';

// TODO (pending): replace this manual check with automated PAN verification + e-sign via Digio,
// called from a server-side function so the API key is never exposed in the browser.
const PAN_CHECK_URL = 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN';

// TEMPORARY (pending review): KYC details are emailed via FormSubmit until Digio is set up.
// Same inbox and service as the contact form (one-time FormSubmit activation applies).
const KYC_TO_EMAIL = 'tradewithyathesht@gmail.com';
const KYC_ENDPOINT = `https://formsubmit.co/ajax/${KYC_TO_EMAIL}`;

// PAN = 5 letters, 4 digits, 1 letter. Keep only characters valid for each position.
const PAN_PATTERN = 'AAAAA9999A';
const cleanPan = (raw) => {
    let out = '';
    for (const ch of raw.toUpperCase().replace(/[^A-Z0-9]/g, '')) {
        if (out.length >= 10) break;
        const want = PAN_PATTERN[out.length];
        if ((want === 'A' && /[A-Z]/.test(ch)) || (want === '9' && /[0-9]/.test(ch))) out += ch;
    }
    return out;
};
const dmy = (iso) => (iso ? iso.split('-').reverse().join('/') : '');

const Ico = {
    user: <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>,
    pin: <><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    id: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2.2" /><path d="M14 10h5M14 14h3" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></>,
    city: <><path d="M3 21h18M5 21V7l7-4 7 4v14" /><path d="M9 21v-6h6v6" /></>,
};
const Icon = ({ name }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{Ico[name]}</svg>
);

const PANVerification = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const plan = getPlan(location.state?.planId || loadCheckout().planId);
    const [pan, setPan] = useState('');
    const [dob, setDob] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [town, setTown] = useState('');
    const [postcode, setPostcode] = useState('');
    const [state, setState] = useState('');
    const [country, setCountry] = useState('India');
    const nextRef = useRef(null);

    const [error, setError] = useState('');
    const [verified, setVerified] = useState(false); // Tracks if user clicked "I Verified"
    const [submitting, setSubmitting] = useState(false);

    const handleVerify = (e) => {
        e.preventDefault();

        // Basic format check
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase())) {
            setError('Invalid PAN format (e.g., ABCDE1234F)');
            return;
        }
        if (!dob || !firstName || !lastName || !email || !phone || !address || !postcode) {
            setError('Please fill in all required fields marked with *');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address.'); return; }
        if (!/^\d{10}$/.test(phone)) { setError('Phone number must be exactly 10 digits.'); return; }
        if (!/^\d{6}$/.test(postcode)) { setError('PIN code must be exactly 6 digits.'); return; }

        setError('');

        // Open the official Income Tax "Verify Your PAN" page in a new tab
        window.open(PAN_CHECK_URL, '_blank', 'noopener,noreferrer');
        setVerified(true); // reveal the in-page "next steps" panel + continue button
        setTimeout(() => nextRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    };

    const goToPayment = () => {
        const billing = { firstName, lastName, email, phone, address, town, postcode, state, country, pan: pan.toUpperCase() };
        saveCheckout({ billing });
        // No plan chosen (page opened directly): send them to pick one first.
        if (!plan) {
            navigate('/', { state: { scrollTo: 'pricing' } });
            return;
        }
        navigate('/checkout', { state: { planId: plan.id, billing } });
        window.scrollTo({ top: 0 });
    };

    const handleContinue = () => {
        if (submitting) return;
        setSubmitting(true);

        const fullName = `${firstName} ${lastName}`.trim();
        const payload = {
            'Full Name': fullName,
            'PAN': pan.toUpperCase(),
            'Date of Birth': dob,
            email,                                   // FormSubmit uses this as Reply-To
            'Phone': phone,
            'Address (as per Aadhaar)': address,
            'Town / City': town,
            'Postcode': postcode,
            'State': state,
            'Country': country,
            'Selected Plan': plan ? `${plan.name} (${formatINRShort(plan.price)} / ${plan.duration})` : 'Not selected',
            'PAN check': 'Client confirmed they checked PAN on the Income Tax portal (not auto-verified)',
            _subject: `New KYC submission — ${fullName} (${pan.toUpperCase()})`,
            _template: 'table',
            _captcha: 'false',
        };

        // Send the details, but never block the client from reaching payment.
        const timeout = new Promise((resolve) => setTimeout(resolve, 6000));
        const send = fetch(KYC_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
        }).catch(() => {});

        Promise.race([send, timeout]).finally(() => {
            setSubmitting(false);
            goToPayment();
        });
    };

    const panValid = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan);
    const step = verified ? 2 : 1;

    return (
        <div className="kyc-page">
            {/* ---------- Hero ---------- */}
            <section className="kyc-hero">
                <div className="kyc-orb kyc-orb-a" aria-hidden="true" />
                <div className="kyc-orb kyc-orb-b" aria-hidden="true" />
                <div className="kyc-hero-inner">
                    <div className="kyc-shield"><Icon name="shield" /></div>
                    <h1 className="kyc-title">Identity Verification</h1>
                    <p className="kyc-sub">A quick, SEBI-mandated KYC step before your subscription begins.</p>
                    {plan && (
                        <div className="kyc-plan">
                            <span className="kyc-plan-label">Selected plan</span>
                            <strong>{plan.name}</strong>
                            <span className="kyc-plan-sep" />
                            <span>{formatINRShort(plan.price)} / {plan.duration}</span>
                        </div>
                    )}
                </div>
            </section>

            <div className="kyc-wrap">
                {/* ---------- Stepper ---------- */}
                <ol className="kyc-steps" aria-label="Progress">
                    {['Your Details', 'PAN Check', 'Payment'].map((label, i) => {
                        const n = i + 1;
                        const state = n < step ? 'done' : n === step ? 'active' : 'todo';
                        return (
                            <li key={label} className={`kyc-step is-${state}`} aria-current={state === 'active' ? 'step' : undefined}>
                                <span className="kyc-step-dot">{state === 'done' ? '✓' : n}</span>
                                <span className="kyc-step-label">{label}</span>
                            </li>
                        );
                    })}
                </ol>

                {/* ---------- Compliance note ---------- */}
                <div className="kyc-note">
                    <div className="kyc-note-icon"><Icon name="id" /></div>
                    <div>
                        <h3>SEBI Compliance Requirement</h3>
                        <p><strong>Step 1:</strong> As per SEBI regulations, PAN verification is mandatory for all investment accounts in India. This helps ensure compliance with KYC (Know Your Customer) norms.</p>
                        <p><strong>Step 2:</strong> After PAN verification, you need to accept Terms &amp; Conditions via E-Sign to proceed with payment.</p>
                    </div>
                </div>

                <form className="kyc-card" onSubmit={handleVerify} noValidate>
                    {/* Personal */}
                    <fieldset className="kyc-section">
                        <legend><span className="kyc-sec-icon"><Icon name="user" /></span>Personal Details</legend>
                        <div className="kyc-grid">
                            <label className="kyc-field">
                                <span>First Name <em>*</em></span>
                                <div className="kyc-input"><Icon name="user" /><input value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="As on PAN card" autoComplete="given-name" /></div>
                            </label>
                            <label className="kyc-field">
                                <span>Last Name <em>*</em></span>
                                <div className="kyc-input"><Icon name="user" /><input value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="As on PAN card" autoComplete="family-name" /></div>
                            </label>
                            <label className="kyc-field">
                                <span>Email <em>*</em></span>
                                <div className="kyc-input"><Icon name="mail" /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" /></div>
                            </label>
                            <label className="kyc-field">
                                <span>Phone <em>*</em></span>
                                <div className="kyc-input kyc-phone">
                                    <span className="kyc-prefix">+91</span>
                                    <input type="tel" inputMode="numeric" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile" autoComplete="tel-national" />
                                    {phone.length === 10 && <span className="kyc-ok" aria-hidden="true">✓</span>}
                                </div>
                            </label>
                        </div>
                    </fieldset>

                    {/* Address */}
                    <fieldset className="kyc-section">
                        <legend><span className="kyc-sec-icon"><Icon name="pin" /></span>Address <small>(as per Aadhaar)</small></legend>
                        <label className="kyc-field">
                            <span>Full Address <em>*</em></span>
                            <div className="kyc-input kyc-textarea"><Icon name="pin" /><textarea rows="3" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House / flat no., street, locality" autoComplete="street-address" /></div>
                        </label>
                        <div className="kyc-grid">
                            <label className="kyc-field">
                                <span>Town / City</span>
                                <div className="kyc-input"><Icon name="city" /><input value={town} onChange={(e) => setTown(e.target.value)} placeholder="City" autoComplete="address-level2" /></div>
                            </label>
                            <label className="kyc-field">
                                <span>PIN Code <em>*</em></span>
                                <div className="kyc-input">
                                    <Icon name="pin" />
                                    <input inputMode="numeric" value={postcode} onChange={(e) => setPostcode(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="6-digit PIN" autoComplete="postal-code" />
                                    {postcode.length === 6 && <span className="kyc-ok" aria-hidden="true">✓</span>}
                                </div>
                            </label>
                            <label className="kyc-field">
                                <span>State</span>
                                <div className="kyc-input kyc-select">
                                    <select value={state} onChange={(e) => setState(e.target.value)}>
                                        <option value="">Select a state…</option>
                                        {INDIAN_STATES.map((st) => <option key={st} value={st}>{st}</option>)}
                                    </select>
                                </div>
                            </label>
                            <label className="kyc-field">
                                <span>Country</span>
                                <div className="kyc-input kyc-select">
                                    <select value={country} onChange={(e) => setCountry(e.target.value)}>
                                        <option value="India">India</option>
                                    </select>
                                </div>
                            </label>
                        </div>
                    </fieldset>

                    {/* Identity */}
                    <fieldset className="kyc-section">
                        <legend><span className="kyc-sec-icon"><Icon name="id" /></span>Identity</legend>
                        <div className="kyc-grid kyc-grid-id">
                            <label className="kyc-field">
                                <span>PAN Number <em>*</em></span>
                                <div className={`kyc-pan ${panValid ? 'is-valid' : ''}`}>
                                    <input
                                        className="kyc-pan-input"
                                        value={pan}
                                        onChange={(e) => setPan(cleanPan(e.target.value))}
                                        maxLength={10}
                                        autoComplete="off"
                                        spellCheck="false"
                                        autoCapitalize="characters"
                                        aria-label="PAN number, 5 letters, 4 digits, 1 letter"
                                    />
                                    <div className="kyc-pan-boxes" aria-hidden="true">
                                        {PAN_PATTERN.split('').map((kind, i) => (
                                            <span key={i} className={`kyc-pan-box ${pan[i] ? 'is-filled' : ''} ${i === pan.length ? 'is-caret' : ''} ${i === 4 || i === 8 ? 'gap-after' : ''}`}>
                                                {pan[i] || (kind === 'A' ? 'A' : '0')}
                                            </span>
                                        ))}
                                        <span className="kyc-pan-check">{panValid ? '✓' : ''}</span>
                                    </div>
                                </div>
                                <small className="kyc-hint">5 letters · 4 digits · 1 letter — e.g. ABCDE1234F</small>
                            </label>
                            <div className="kyc-field">
                                <span>Date of Birth <em>*</em></span>
                                <DatePicker
                                    className="dp-form kyc-dob"
                                    value={dob}
                                    onChange={setDob}
                                    placeholder="Select your date of birth"
                                    ariaLabel="Date of birth"
                                    maxDate={new Date().toLocaleDateString('en-CA')}
                                    initialView="years"
                                    defaultViewDate="1990-01-01"
                                />
                                <small className="kyc-hint">As printed on your PAN card</small>
                            </div>
                        </div>
                    </fieldset>

                    {error && <p className="kyc-error" role="alert">{error}</p>}

                    <button type="submit" className="kyc-submit">
                        <Icon name="shield" />
                        {verified ? 'Re-open Income Tax PAN Check' : 'Check PAN on Income Tax Portal'}
                    </button>
                </form>

                {/* ---------- Next step ---------- */}
                <div ref={nextRef} className={`kyc-next ${verified ? 'is-ready' : ''}`}>
                    {verified ? (
                        <>
                            <h3>Next: verify on the Income Tax portal</h3>
                            <p className="kyc-next-sub">The official “Verify Your PAN” page has opened in a new tab. Enter these details there:</p>
                            <ol className="kyc-next-list">
                                <li><span>PAN</span><strong>{pan}</strong></li>
                                <li><span>Full name</span><strong>As printed on your PAN card</strong></li>
                                <li><span>Date of birth</span><strong>{dmy(dob)}</strong></li>
                                <li><span>Mobile</span><strong>Receive the OTP and verify</strong></li>
                            </ol>
                            <p className="kyc-next-sub">Once the portal confirms your PAN, continue below.</p>
                            <button type="button" className="kyc-continue" onClick={handleContinue} disabled={submitting}>
                                {submitting ? 'Saving your details…' : 'I Have Checked My PAN → Continue to Payment'}
                            </button>
                            <a className="kyc-reopen" href={PAN_CHECK_URL} target="_blank" rel="noopener noreferrer">Tab didn’t open? Open the Income Tax page ↗</a>
                        </>
                    ) : (
                        <p>After clicking “Check PAN on Income Tax Portal”, follow the steps on the government page.</p>
                    )}
                </div>

                <p className="kyc-foot">
                    <Icon name="shield" />
                    Your PAN is checked on the official Income Tax portal — free and secure. We never ask for your Income Tax password or OTP.
                </p>
            </div>
        </div>
    );
};

export default PANVerification;