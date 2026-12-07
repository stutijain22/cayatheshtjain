import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Project.css';
import Button from '../components/Button';
import { useToast } from '../components/ToastContext';
import { resetPassword, authErrorMessage } from '../auth';

const ForgotPasswordPage = () => {
    const { showToast } = useToast();
    const [email, setEmail] = useState('');
    const [busy, setBusy] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setBusy(true);
        try {
            await resetPassword(email.trim());
            setSent(true);
            showToast('Password reset link sent. Please check your email.');
        } catch (err) {
            console.error('Reset failed:', err);
            // Don't reveal whether an account exists for this email
            if (err?.code === 'auth/user-not-found') {
                setSent(true);
            } else {
                setError(authErrorMessage(err));
            }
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

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <h2 className="auth-title">Reset Password</h2>
                        <p className="auth-subtitle">Enter your email to receive reset instructions</p>

                        {sent ? (
                            <p className="auth-success" role="status">
                                If an account exists for <strong>{email}</strong>, a password reset link has been sent. Please check your inbox (and spam folder).
                            </p>
                        ) : (
                            <>
                                <div className="form-group">
                                    <label htmlFor="forgot-email">Email Address</label>
                                    <input
                                        type="email"
                                        id="forgot-email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                {error && <p className="auth-error" role="alert">{error}</p>}

                                <Button variant="primary" type="submit" className="auth-submit-btn" disabled={busy}>
                                    {busy ? 'Sending…' : 'Send Reset Link'}
                                </Button>
                            </>
                        )}

                        <p className="auth-footer-text">
                            Remember your password? <Link to="/auth" className="auth-link">Back to Login</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
