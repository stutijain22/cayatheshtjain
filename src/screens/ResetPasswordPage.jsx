import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './Project.css';
import Button from '../components/Button';
import { useToast } from '../components/ToastContext';
import { checkResetCode, completePasswordReset, authErrorMessage } from '../auth';

// Opened from the "Reset your password" email:
//   https://cayatheshtjain.com/reset-password?mode=resetPassword&oobCode=...&continueUrl=...
// (Firebase console > Authentication > Templates > Password reset > Customise action URL
//  must be set to https://cayatheshtjain.com/reset-password for the email to link here.)
const EyeIcon = ({ open }) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {open ? (
            <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
        ) : (
            <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" /><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>
        )}
    </svg>
);

// Password input with a show/hide (eye) button.
const PasswordField = ({ id, label, value, onChange, placeholder }) => {
    const [visible, setVisible] = useState(false);
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>
            <div className="password-field">
                <input
                    type={visible ? 'text' : 'password'}
                    id={id}
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    autoComplete="new-password"
                    required
                />
                <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    aria-pressed={visible}
                >
                    <EyeIcon open={!visible} />
                </button>
            </div>
        </div>
    );
};

const ResetPasswordPage = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const { showToast } = useToast();

    const mode = params.get('mode');
    const oobCode = params.get('oobCode');
    const linkOk = mode === 'resetPassword' && !!oobCode;

    const [stage, setStage] = useState(linkOk ? 'checking' : 'invalid'); // checking | form | done | invalid
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!linkOk) return;
        let cancelled = false;
        checkResetCode(oobCode)
            .then((addr) => { if (!cancelled) { setEmail(addr); setStage('form'); } })
            .catch((err) => {
                console.error('Reset link check failed:', err);
                if (!cancelled) { setError(authErrorMessage(err)); setStage('invalid'); }
            });
        return () => { cancelled = true; };
    }, [linkOk, oobCode]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
        if (password !== confirm) { setError('The two passwords do not match.'); return; }
        setBusy(true);
        try {
            await completePasswordReset(oobCode, password);
            setStage('done');
            showToast('Password changed. Please log in with your new password.');
        } catch (err) {
            console.error('Password reset failed:', err);
            setError(authErrorMessage(err));
            if (['auth/expired-action-code', 'auth/invalid-action-code'].includes(err?.code)) setStage('invalid');
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-logo">
                        <img src="/webLogo.jpg" alt="Logo" />
                        <h3>Yathesht Jain</h3>
                    </div>

                    <div className="auth-form reset-page">
                        <div className="reset-head">
                            <h2 className="auth-title">Set a New Password</h2>
                            {stage === 'checking' && <p className="auth-subtitle">Checking your reset link…</p>}
                            {stage === 'form' && <p className="auth-subtitle">Choose a new password for <strong>{email}</strong></p>}
                        </div>

                        {stage === 'invalid' && (
                            <>
                                <p className="auth-error" role="alert">
                                    {error || 'This password reset link is invalid.'} Reset links work once and expire after a while. Please request a new one.
                                </p>
                                <Button variant="primary" className="auth-submit-btn" onClick={() => navigate('/forgot-password')}>
                                    Request a New Link
                                </Button>
                            </>
                        )}

                        {stage === 'form' && (
                            <form className="reset-form" onSubmit={handleSubmit} noValidate>

                                <PasswordField
                                    id="reset-password"
                                    label="New Password"
                                    placeholder="At least 6 characters"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <PasswordField
                                    id="reset-confirm"
                                    label="Confirm New Password"
                                    placeholder="Type it again"
                                    value={confirm}
                                    onChange={(e) => setConfirm(e.target.value)}
                                />

                                {error && <p className="auth-error" role="alert">{error}</p>}

                                <Button variant="primary" type="submit" className="auth-submit-btn" disabled={busy}>
                                    {busy ? 'Saving…' : 'Change Password'}
                                </Button>
                            </form>
                        )}

                        {stage === 'done' && (
                            <>
                                <p className="auth-success" role="status">
                                    Your password has been changed. You can now log in with your new password.
                                </p>
                                <Button variant="primary" className="auth-submit-btn" onClick={() => navigate('/auth', { state: { email } })}>
                                    Go to Login
                                </Button>
                            </>
                        )}

                        <p className="auth-footer-text">
                            <Link to="/auth" className="auth-link">Back to Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
