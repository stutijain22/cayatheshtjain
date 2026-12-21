import React, { useMemo, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { GST, INDIAN_STATES, calcTotals, formatINR, getPlan, loadCheckout, saveCheckout } from '../data/plans';
import './Checkout.css';

// Payee details (same UPI as the Bank Account Details page)
const UPI_ID = 'cayathesht@okhdfcbank';
const UPI_NAME = 'Yathesht Jain';

// TEMPORARY (pending review): order + payment details are emailed via FormSubmit until a gateway is connected.
const ORDER_TO_EMAIL = 'tradewithyathesht@gmail.com';
const ORDER_ENDPOINT = `https://formsubmit.co/ajax/${ORDER_TO_EMAIL}`;

const Field = ({ label, required, optional, children }) => (
    <label className="co-field">
        <span className="co-label">
            {label}
            {required && <span className="co-req"> *</span>}
            {optional && <span className="co-opt"> (optional)</span>}
        </span>
        {children}
    </label>
);

const CheckoutPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const saved = loadCheckout();
    const plan = getPlan(location.state?.planId || saved.planId);
    const initial = location.state?.billing || saved.billing || {};
    // Set by the PAN verification step; checkout is only open to verified buyers.
    const kyc = location.state?.kyc || saved.kyc || null;

    const [b, setB] = useState({
        firstName: initial.firstName || '',
        lastName: initial.lastName || '',
        email: initial.email || '',
        phone: initial.phone || '',
        company: '',
        gstin: '',
        address: initial.address || '',
        address2: '',
        town: initial.town || '',
        postcode: initial.postcode || '',
        state: INDIAN_STATES.find((s) => s.toLowerCase() === (initial.state || '').trim().toLowerCase()) || '',
        country: 'India',
        pan: initial.pan || '',
    });
    const [utr, setUtr] = useState('');
    const [status, setStatus] = useState(''); // '', 'sending', 'done', 'error'
    const [error, setError] = useState('');

    const set = (k) => (e) => setB((prev) => ({ ...prev, [k]: e.target.value }));
    const totals = useMemo(() => (plan ? calcTotals(plan.price, b.state) : null), [plan, b.state]);

    if (plan && !kyc) {
        return <Navigate to="/pan-verification" replace state={{ planId: plan.id }} />;
    }

    if (!plan) {
        return (
            <div className="co-page">
                <div className="co-empty">
                    <h1>No plan selected</h1>
                    <p>Please choose a subscription plan to continue to checkout.</p>
                    <button type="button" className="co-btn" onClick={() => navigate('/', { state: { scrollTo: 'pricing' } })}>
                        View Plans
                    </button>
                </div>
            </div>
        );
    }

    const amount = totals.total.toFixed(2);
    const upiLink = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(UPI_NAME)}`
        + `&am=${amount}&cu=INR&tn=${encodeURIComponent(`${plan.name} plan - ${b.firstName} ${b.lastName}`.trim())}`;
    const sac = GST.sac ? ` | SAC : ${GST.sac}` : '';

    const validate = () => {
        const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'town', 'postcode', 'state'];
        if (required.some((k) => !String(b[k]).trim())) return 'Please fill in all required billing fields marked *.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return 'Please enter a valid email address.';
        if (!/^\d{10}$/.test(b.phone.replace(/\D/g, '').slice(-10))) return 'Please enter a valid 10-digit phone number.';
        if (!/^\d{6}$/.test(b.postcode.trim())) return 'Please enter a valid 6-digit PIN code.';
        if (b.gstin && !/^[0-9A-Z]{15}$/i.test(b.gstin.trim())) return 'GST number should be 15 characters.';
        if (utr.trim().length < 6) return 'Please enter the UPI / bank transaction reference (UTR) after paying.';
        return '';
    };

    const submitPayment = (e) => {
        e.preventDefault();
        const msg = validate();
        if (msg) { setError(msg); return; }
        setError('');
        setStatus('sending');
        saveCheckout({ billing: b });

        const payload = {
            'Plan': `${plan.name} (${plan.duration})`,
            'Plan Price': formatINR(totals.subtotal),
            ...Object.fromEntries(totals.lines.map((l) => [l.label, formatINR(l.amount)])),
            'Total Paid': formatINR(totals.total),
            'Transaction Ref (UTR)': utr.trim(),
            'Name': `${b.firstName} ${b.lastName}`,
            email: b.email,
            'Phone': b.phone,
            'PAN (verified)': kyc.panMasked,
            'KYC ID': kyc.id,
            'Company': b.company || '—',
            'GST Number': b.gstin || '—',
            'Address': [b.address, b.address2].filter(Boolean).join(', '),
            'City': b.town,
            'PIN Code': b.postcode,
            'State': b.state,
            'Country': b.country,
            _subject: `New payment — ${plan.name} plan — ${formatINR(totals.total)} — ${b.firstName} ${b.lastName}`,
            _template: 'table',
            _captcha: 'false',
        };

        fetch(ORDER_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload),
        })
            .then((res) => res.json().catch(() => ({})).then((d) => ({ ok: res.ok, d })))
            .then(({ ok, d }) => setStatus(ok && String(d.success) === 'true' ? 'done' : 'error'))
            .catch(() => setStatus('error'));
    };

    if (status === 'done') {
        return (
            <div className="co-page">
                <div className="co-empty">
                    <div className="co-done-icon">✓</div>
                    <h1>Thank you, {b.firstName}!</h1>
                    <p>
                        We've received your payment details for the <strong>{plan.name}</strong> plan
                        ({formatINR(totals.total)}). We'll confirm your payment and share your subscription details on{' '}
                        <strong>{b.email}</strong> shortly.
                    </p>
                    <Link to="/" className="co-btn">Back to Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="co-page">
            <div className="co-layout">
                {/* Left: billing */}
                <div className="co-col">
                    <div className="co-card co-returning">
                        Returning customer? <Link to="/auth">Click here to login</Link>
                    </div>

                    <div className="co-card co-returning">
                        ✓ PAN verified: <strong>{kyc.panMasked}</strong>{' '}
                        <Link to="/pan-verification" state={{ planId: plan.id }}>Change</Link>
                    </div>

                    <form className="co-card" onSubmit={submitPayment} id="checkout-form" noValidate>
                        <h2 className="co-h2">Billing Details</h2>

                        <div className="co-grid">
                            <Field label="First Name (with middle name if on PAN)" required>
                                <input value={b.firstName} onChange={set('firstName')} placeholder="First Name" />
                            </Field>
                            <Field label="Last Name (as per PAN)" required>
                                <input value={b.lastName} onChange={set('lastName')} placeholder="Last Name" />
                            </Field>
                            <Field label="Email Address" required>
                                <input type="email" value={b.email} onChange={set('email')} placeholder="Email Address" />
                            </Field>
                            <Field label="Phone" required>
                                <input type="tel" value={b.phone} onChange={set('phone')} placeholder="Phone" />
                            </Field>
                            <Field label="Company Name" optional>
                                <input value={b.company} onChange={set('company')} placeholder="Company Name" />
                            </Field>
                            <Field label="GST Number" optional>
                                <input value={b.gstin} onChange={(e) => setB((p) => ({ ...p, gstin: e.target.value.toUpperCase() }))} placeholder="Your GST Number" maxLength={15} />
                            </Field>
                        </div>

                        <Field label="Address as per Aadhaar" required>
                            <input value={b.address} onChange={set('address')} placeholder="House number and street name" />
                        </Field>
                        <input className="co-input-only" value={b.address2} onChange={set('address2')} placeholder="Apartment, suite, unit, etc. (optional)" />

                        <div className="co-grid">
                            <Field label="Town / City" required>
                                <input value={b.town} onChange={set('town')} placeholder="Town / City" />
                            </Field>
                            <Field label="PIN Code" required>
                                <input value={b.postcode} onChange={set('postcode')} placeholder="6-digit PIN" maxLength={6} inputMode="numeric" />
                            </Field>
                            <Field label="State" required>
                                <select value={b.state} onChange={set('state')}>
                                    <option value="">Select a state…</option>
                                    {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </Field>
                            <Field label="Country / Region" required>
                                <select value={b.country} onChange={set('country')}>
                                    <option value="India">India</option>
                                </select>
                            </Field>
                        </div>
                    </form>
                </div>

                {/* Right: order + payment */}
                <div className="co-col co-side">
                    <div className="co-card">
                        <h2 className="co-h2">Order Details</h2>
                        <table className="co-order">
                            <thead>
                                <tr><th>Product</th><th>Subtotal</th></tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{plan.name} Plan ({plan.duration}) <span className="co-qty">× 1</span></td>
                                    <td>{formatINR(totals.subtotal)}</td>
                                </tr>
                                <tr><td>Subtotal</td><td>{formatINR(totals.subtotal)}</td></tr>
                                {totals.lines.map((l) => (
                                    <tr key={l.label}><td>{l.label}{sac}</td><td>{formatINR(l.amount)}</td></tr>
                                ))}
                                <tr className="co-total"><td>Total</td><td>{formatINR(totals.total)}</td></tr>
                            </tbody>
                        </table>
                        {GST.enabled && !b.state && (
                            <p className="co-note">Select your state to see the exact GST split (CGST + SGST within {GST.businessState}, IGST elsewhere).</p>
                        )}
                    </div>

                    <div className="co-card">
                        <div className="co-pay-head">
                            <span>Pay via UPI</span>
                            <span className="co-pay-amount">{formatINR(totals.total)}</span>
                        </div>

                        <a href={upiLink} className="co-qr" aria-label={`Pay ${formatINR(totals.total)} via UPI`}>
                            <QRCodeSVG value={upiLink} size={512} level="M" marginSize={0} fgColor="#173f4a" bgColor="#ffffff" className="co-qr-svg" />
                        </a>
                        {/* Computers: scan with a phone. Phones/tablets: tap to open a UPI app. */}
                        <p className="co-pay-hint co-only-desktop">
                            Scan this QR with any UPI app on your phone — the amount is filled in for you.
                        </p>
                        <p className="co-pay-hint co-only-touch">
                            Tap the QR or the button below to open your UPI app — the amount is filled in for you.
                        </p>
                        <a href={upiLink} className="co-btn co-btn-block co-btn-upi co-only-touch">Pay {formatINR(totals.total)} with UPI app</a>
                        <p className="co-pay-alt">
                            Prefer a bank transfer? Use the details on our <Link to="/bank-account-details">Bank Account Details</Link> page.
                        </p>

                        <div className="co-divider" />

                        <Field label="Transaction reference (UTR) after paying" required>
                            <input form="checkout-form" value={utr} onChange={(e) => setUtr(e.target.value)} placeholder="e.g. 412345678901" />
                        </Field>

                        {error && <p className="co-error">{error}</p>}
                        {status === 'error' && <p className="co-error">We couldn't send your details. Please try again, or email {ORDER_TO_EMAIL}.</p>}

                        <button type="submit" form="checkout-form" className="co-btn co-btn-block" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Submitting…' : 'Submit Payment Details'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
