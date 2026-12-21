import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import './Project.css';
import Button from '../components/Button';
import SocialAuthButtons from '../components/SocialAuthButtons';
import { useToast } from '../components/ToastContext';
import { signUpWithEmail, signInWithGoogle, signInWithApple, authErrorMessage } from '../auth';

const SignupPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();
    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const from = location.state?.from || '/';
    const goNext = () => navigate(from, { replace: true, state: location.state?.planId ? { planId: location.state.planId } : undefined });

    const set = (key) => (e) => {
        const value = key === 'phone' ? e.target.value.replace(/\D/g, '').slice(0, 10) : e.target.value;
        setForm((f) => ({ ...f, [key]: value }));
    };

    const run = async (signUp, successMessage) => {
        setError('');
        setBusy(true);
        try {
            const user = await signUp();
            showToast(successMessage(user));
            goNext();
        } catch (err) {
            console.error('Signup failed:', err);
            const message = authErrorMessage(err);
            setError(message);
            if (err?.code !== 'auth/popup-closed-by-user') showToast(message, 'error');
        } finally {
            setBusy(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.phone.length !== 10) {
            setError('Phone number must be exactly 10 digits.');
            return;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        if (form.password !== form.confirm) {
            setError('Passwords do not match.');
            return;
        }
        run(
            () => signUpWithEmail({ name: form.name.trim(), email: form.email.trim(), phone: form.phone, password: form.password }),
            () => 'Account created successfully!'
        );
    };

    const social = (signIn) => run(signIn, (user) => `Welcome ${(user.displayName || 'User').split(' ')[0]}!`);

    return (
        <div className="auth-page">


            <div className="auth-container">
                <div className="auth-card">

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <h2 className="auth-title">Create Account</h2>
                        <p className="auth-subtitle">Join us to start your investment journey</p>

                        <div className="form-group">
                            <label htmlFor="signup-name">Full Name</label>
                            <input
                                type="text"
                                id="signup-name"
                                placeholder="Enter your full name"
                                value={form.name}
                                onChange={set('name')}
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="signup-email">Email Address</label>
                            <input
                                type="email"
                                id="signup-email"
                                placeholder="Enter your email"
                                value={form.email}
                                onChange={set('email')}
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="signup-phone">Phone Number</label>
                            <input
                                type="tel"
                                id="signup-phone"
                                placeholder="Enter your 10-digit phone number"
                                value={form.phone}
                                onChange={set('phone')}
                                inputMode="numeric"
                                autoComplete="tel-national"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="signup-password">Password</label>
                            <input
                                type="password"
                                id="signup-password"
                                placeholder="Create a password (min. 6 characters)"
                                value={form.password}
                                onChange={set('password')}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="signup-confirm">Confirm Password</label>
                            <input
                                type="password"
                                id="signup-confirm"
                                placeholder="Confirm your password"
                                value={form.confirm}
                                onChange={set('confirm')}
                                autoComplete="new-password"
                                required
                            />
                        </div>

                        {error && <p className="auth-error" role="alert">{error}</p>}

                        <Button variant="primary" type="submit" className="auth-submit-btn" disabled={busy}>
                            {busy ? 'Please wait…' : 'Sign Up'}
                        </Button>

                        <div className="auth-divider">
                            <span>OR</span>
                        </div>

                        <SocialAuthButtons
                            mode="signup"
                            busy={busy}
                            onGoogle={() => social(signInWithGoogle)}
                            onApple={() => social(signInWithApple)}
                        />

                        <p className="auth-footer-text">
                            Already have an account? <Link to="/auth" state={location.state} className="auth-link">Login</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
