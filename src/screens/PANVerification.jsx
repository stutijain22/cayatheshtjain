import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { httpsCallable } from 'firebase/functions';
import { functions } from '../firebase';
import { useToast } from '../components/ToastContext';
import { useAuth } from '../components/AuthContext';
import Button from '../components/Button';
import { formatINR, getPlan, loadCheckout, saveCheckout } from '../data/plans';
import './Project.css';

const verifyPanCallable = httpsCallable(functions, 'verifyPan');

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STATUS_MESSAGES = {
    NAME_MISMATCH: 'The name you entered does not match the name on your PAN. Enter your first and last name exactly as printed on your PAN card.',
    DOB_MISMATCH: 'The date of birth you entered does not match PAN records.',
    INVALID_PAN: 'This PAN was not found or is inactive. Please check the PAN number.',
};

const INDIAN_STATES = [
    'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chandigarh',
    'Chhattisgarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka', 'Kerala', 'Ladakh', 'Lakshadweep',
    'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry',
    'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand',
    'West Bengal',
];

const CONSENTS = [
    { id: 'accurate', label: 'I confirm that the details provided above are true and the PAN belongs to me.' },
    {
        id: 'terms',
        label: (
            <>
                I have read and accept the <Link to="/terms-of-use" target="_blank">Terms of Use</Link>,{' '}
                <Link to="/mitc" target="_blank">MITC</Link> and{' '}
                <Link to="/general-disclaimer" target="_blank">Disclaimer</Link>.
            </>
        ),
    },
    { id: 'risk', label: 'I understand that investments in the securities market are subject to market risks and research does not guarantee returns.' },
    { id: 'kyc', label: 'I consent to my KYC details being verified and stored as per SEBI regulations.' },
];

const EMPTY_FORM = {
    firstName: '', lastName: '', email: '', phone: '',
    address: '', town: '', state: '', postcode: '', country: 'India',
    pan: '', dob: '',
};

const PANVerificationForm = ({ initial }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { showToast } = useToast();
    // The pricing cards send { planId }; it is also kept in sessionStorage so it survives login/refresh.
    const plan = getPlan(location.state?.planId || loadCheckout().planId);

    const [form, setForm] = useState({ ...EMPTY_FORM, ...initial });
    const [errors, setErrors] = useState({});
    const [verifyError, setVerifyError] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null); // { status, kycId, panMasked, nameOnPanMasked }
    const [consents, setConsents] = useState({});

    const verified = result?.status === 'VERIFIED';
    const allConsented = CONSENTS.every((c) => consents[c.id]);
    const canProceed = verified && allConsented && !!plan;

    const setField = (name) => (e) => {
        let value = e.target.value;
        if (name === 'pan') value = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (name === 'phone' || name === 'postcode') value = value.replace(/\D/g, '');
        setForm((f) => ({ ...f, [name]: value }));
        setErrors((er) => ({ ...er, [name]: undefined }));
    };

    const validate = () => {
        const er = {};
        if (!form.firstName.trim()) er.firstName = 'Required';
        if (!form.lastName.trim()) er.lastName = 'Required';
        if (!EMAIL_REGEX.test(form.email)) er.email = 'Enter a valid email';
        if (form.phone.length !== 10) er.phone = 'Enter a 10-digit mobile number';
        if (!form.address.trim()) er.address = 'Required';
        if (!form.town.trim()) er.town = 'Required';
        if (!form.state) er.state = 'Select your state';
        if (form.postcode.length !== 6) er.postcode = 'Enter a 6-digit PIN code';
        if (!PAN_REGEX.test(form.pan)) er.pan = 'Invalid PAN format (e.g., ABCDE1234F)';
        if (!form.dob) er.dob = 'Required';
        setErrors(er);
        return Object.keys(er).length === 0;
    };

    const handleVerify = async () => {
        if (loading || verified) return;
        setVerifyError('');
        if (!validate()) {
            setVerifyError('Please correct the highlighted fields.');
            return;
        }

        setResult(null);
        setLoading(true);
        try {
            const { data } = await verifyPanCallable(form);
            setResult(data);
            if (data.status === 'VERIFIED') {
                showToast('PAN verified successfully!');
            } else {
                setVerifyError(STATUS_MESSAGES[data.status] || 'PAN verification failed. Please try again.');
            }
        } catch (err) {
            console.error('PAN verification error:', err);
            // HttpsError messages from the function are user-friendly; network errors are not.
            const message = err?.code === 'functions/invalid-argument' || err?.code === 'functions/unavailable'
                ? err.message
                : 'Could not verify PAN right now. Please try again in a moment.';
            if (import.meta.env.DEV) {
                // Developer hint only (never shown on the live site)
                console.warn(
                    import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true'
                        ? 'verifyPan failed: is the emulator running? Start it with `npm run emulators`.'
                        : 'verifyPan failed: you are on `npm run dev`, which calls the real Firebase project where verifyPan is not deployed. For local testing use `npm run emulators` + `npm run dev:kyc`.',
                    err?.code, err?.message
                );
            }
            setVerifyError(message);
            showToast(message, 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = () => {
        setResult(null);
        setVerifyError('');
    };

    const handleContinue = () => {
        if (!canProceed) return;
        const { firstName, lastName, email, phone, address, town, postcode, state, pan } = form;
        const billing = { firstName, lastName, email, phone, address, town, postcode, state, pan };
        const kyc = { id: result.kycId, panMasked: result.panMasked };
        saveCheckout({ planId: plan?.id, billing, kyc });
        navigate('/checkout', { state: { planId: plan?.id, billing, kyc } });
    };

    const locked = loading || verified;

    const field = (name, label, { type = 'text', required = true, placeholder, full, ...rest } = {}) => (
        <div className={`kyc-field ${full ? 'kyc-field-full' : ''} ${errors[name] ? 'has-error' : ''}`}>
            <label htmlFor={`kyc-${name}`}>
                {label} {required && <span className="kyc-req">*</span>}
            </label>
            <input
                id={`kyc-${name}`}
                type={type}
                value={form[name]}
                onChange={setField(name)}
                placeholder={placeholder}
                {...rest}
            />
            {errors[name] && <span className="kyc-field-error">{errors[name]}</span>}
        </div>
    );

    return (
        <div className="kyc-page">
            <div className="container">
                <div className="kyc-header">
                    <h1 className="kyc-title">Checkout</h1>
                    <ol className="kyc-steps">
                        <li className="done">Choose Plan</li>
                        <li className={verified ? 'done' : 'active'}>Identity Verification</li>
                        <li className={verified ? 'active' : ''}>Agreement &amp; Payment</li>
                    </ol>
                </div>

                <div className="kyc-layout">
                    {/* LEFT: billing + identification */}
                    <div className="kyc-main">
                        <section className="kyc-card">
                            <div className="kyc-card-head">
                                <span className="kyc-card-num">1</span>
                                <div>
                                    <h2>Billing Details</h2>
                                    <p>Enter your name exactly as printed on your PAN card.</p>
                                </div>
                            </div>

                            <fieldset disabled={locked} className="kyc-grid">
                                {field('firstName', 'First Name (as per PAN)', { autoComplete: 'given-name' })}
                                {field('lastName', 'Last Name (as per PAN)', { autoComplete: 'family-name' })}
                                {field('email', 'Email Address', { type: 'email', autoComplete: 'email' })}
                                {field('phone', 'Mobile Number', { type: 'tel', inputMode: 'numeric', maxLength: 10, placeholder: '10-digit mobile number', autoComplete: 'tel-national' })}

                                <div className={`kyc-field kyc-field-full ${errors.address ? 'has-error' : ''}`}>
                                    <label htmlFor="kyc-address">Address (as per Aadhaar) <span className="kyc-req">*</span></label>
                                    <textarea id="kyc-address" rows="3" value={form.address} onChange={setField('address')} placeholder="House no., street, area" autoComplete="street-address" />
                                    {errors.address && <span className="kyc-field-error">{errors.address}</span>}
                                </div>

                                {field('town', 'Town / City', { autoComplete: 'address-level2' })}

                                <div className={`kyc-field ${errors.state ? 'has-error' : ''}`}>
                                    <label htmlFor="kyc-state">State <span className="kyc-req">*</span></label>
                                    <select id="kyc-state" value={form.state} onChange={setField('state')}>
                                        <option value="">Select state</option>
                                        {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                    {errors.state && <span className="kyc-field-error">{errors.state}</span>}
                                </div>

                                {field('postcode', 'PIN Code', { inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' })}
                                {field('country', 'Country', { readOnly: true })}
                            </fieldset>
                        </section>

                        <section className={`kyc-card kyc-id-card ${verified ? 'is-verified' : ''}`}>
                            <div className="kyc-card-head">
                                <span className="kyc-card-num">2</span>
                                <div>
                                    <h2>Identification Verification</h2>
                                    <p>As per SEBI regulations, PAN verification is mandatory before subscribing to research services.</p>
                                </div>
                                {verified && <span className="kyc-badge">✓ Verified</span>}
                            </div>

                            <fieldset disabled={locked} className="kyc-grid">
                                {field('pan', 'PAN Number', { maxLength: 10, placeholder: 'ABCDE1234F', className: 'kyc-pan-input', autoComplete: 'off' })}
                                {field('dob', 'Date of Birth (as per PAN)', { type: 'date', max: new Date().toISOString().slice(0, 10) })}
                            </fieldset>

                            {verified ? (
                                <div className="kyc-result success">
                                    <div className="kyc-result-icon">✓</div>
                                    <div className="kyc-result-body">
                                        <strong>PAN verified successfully</strong>
                                        <span>PAN: {result.panMasked}</span>
                                        {result.nameOnPanMasked && <span>Name as per PAN: {result.nameOnPanMasked}</span>}
                                    </div>
                                    <button type="button" className="kyc-link-btn" onClick={handleEdit}>Edit details</button>
                                </div>
                            ) : (
                                <>
                                    {verifyError && (
                                        <div className="kyc-result error" role="alert">
                                            <div className="kyc-result-icon">!</div>
                                            <div className="kyc-result-body"><span>{verifyError}</span></div>
                                        </div>
                                    )}
                                    <Button variant="primary" className="kyc-verify-btn" onClick={handleVerify} disabled={loading}>
                                        {loading ? <><span className="kyc-spinner" /> Verifying…</> : 'Verify PAN'}
                                    </Button>
                                </>
                            )}

                            <p className="kyc-secure-note">🔒 Your PAN is checked instantly against Income Tax Department records and stored securely.</p>
                        </section>
                    </div>

                    {/* RIGHT: order summary + consents */}
                    <aside className="kyc-summary">
                        <div className="kyc-card kyc-summary-card">
                            <h2 className="kyc-summary-title">Your Order</h2>

                            {plan ? (
                                <>
                                    <div className="kyc-summary-row kyc-summary-plan">
                                        <div>
                                            <strong>{plan.name} Plan</strong>
                                            <span>{plan.duration}</span>
                                        </div>
                                        <strong>{formatINR(plan.price)}</strong>
                                    </div>
                                    {plan.features?.length > 0 && (
                                        <ul className="kyc-summary-features">
                                            {plan.features.map((f) => <li key={f}>✓ {f}</li>)}
                                        </ul>
                                    )}
                                    <div className="kyc-summary-row kyc-summary-total">
                                        <span>Plan price</span>
                                        <strong>{formatINR(plan.price)}</strong>
                                    </div>
                                </>
                            ) : (
                                <div className="kyc-summary-empty">
                                    <p>No plan selected.</p>
                                    <button type="button" className="kyc-link-btn" onClick={() => navigate('/', { state: { scrollTo: 'pricing' } })}>
                                        Choose a plan →
                                    </button>
                                </div>
                            )}

                            <div className="kyc-consents">
                                {CONSENTS.map((c) => (
                                    <label key={c.id} className="kyc-consent">
                                        <input
                                            type="checkbox"
                                            checked={!!consents[c.id]}
                                            onChange={(e) => setConsents((s) => ({ ...s, [c.id]: e.target.checked }))}
                                        />
                                        <span>{c.label}</span>
                                    </label>
                                ))}
                            </div>

                            <Button variant="primary" className="kyc-proceed-btn" onClick={handleContinue} disabled={!canProceed}>
                                Proceed to Payment →
                            </Button>
                            {!plan && <p className="kyc-hint">Choose a plan to continue.</p>}
                            {plan && !verified && <p className="kyc-hint">Verify your PAN to continue.</p>}
                            {verified && !allConsented && <p className="kyc-hint">Please accept all declarations to continue.</p>}
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

// Checkout requires login: the KYC record is linked to the user's account.
const PANVerification = () => {
    const location = useLocation();
    const { user, profile, loading } = useAuth();

    if (loading) {
        return <div className="kyc-page"><div className="container"><p className="kyc-hint">Loading…</p></div></div>;
    }
    if (!user) {
        return <Navigate to="/auth" replace state={{ from: '/pan-verification', planId: location.state?.planId }} />;
    }

    // Pre-fill from the account (user can still edit to match the PAN card exactly)
    const fullName = (profile?.name || user.displayName || '').trim();
    const [firstName = '', ...rest] = fullName.split(/\s+/);
    const initial = {
        firstName,
        lastName: rest.join(' '),
        email: user.email || '',
        phone: (profile?.phone || '').replace(/\D/g, '').slice(-10),
    };
    return <PANVerificationForm key={user.uid} initial={initial} />;
};

export default PANVerification;
