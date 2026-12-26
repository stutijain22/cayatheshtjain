import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import './Project.css';
import Button from '../components/Button';
import SocialAuthButtons from '../components/SocialAuthButtons';
import { useToast } from '../components/ToastContext';
import { signInWithEmail, signInWithGoogle, signInWithApple, authErrorMessage } from '../auth';

const LoginPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();
    const [email, setEmail] = useState(location.state?.email || ''); // pre-filled after a password reset
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    // Where to go after login (e.g. back to checkout with the chosen plan)
    const from = location.state?.from || '/';
    const goNext = () => navigate(from, { replace: true, state: location.state?.planId ? { planId: location.state.planId } : undefined });

    const run = async (signIn) => {
        setError('');
        setBusy(true);
        try {
            const user = await signIn();
            showToast(`Welcome back, ${(user.displayName || user.email || 'User').split(' ')[0]}!`);
            goNext();
        } catch (err) {
            console.error('Login failed:', err);
            const message = authErrorMessage(err);
            setError(message);
            if (err?.code !== 'auth/popup-closed-by-user') showToast(message, 'error');
        } finally {
            setBusy(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        run(() => signInWithEmail(email.trim(), password));
    };

    return (
        <div className="auth-page">


            <div className="auth-container">
                <div className="auth-card">

                    <form className="auth-form" onSubmit={handleSubmit}>
                        <h2 className="auth-title">Welcome Back</h2>
                        <p className="auth-subtitle">Login to access your account</p>

                        <div className="form-group">
                            <label htmlFor="login-email">Email Address</label>
                            <input
                                type="email"
                                id="login-email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="login-password">Password</label>
                            <input
                                type="password"
                                id="login-password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                        </div>

                        <Link to="/forgot-password" className="forgot-link">
                            Forgot Password?
                        </Link>

                        {error && <p className="auth-error" role="alert">{error}</p>}

                        <Button variant="primary" type="submit" className="auth-submit-btn" disabled={busy}>
                            {busy ? 'Please wait…' : 'Login'}
                        </Button>

                        <div className="auth-divider">
                            <span>OR</span>
                        </div>

                        <SocialAuthButtons
                            busy={busy}
                            onGoogle={() => run(signInWithGoogle)}
                            onApple={() => run(signInWithApple)}
                        />

                        <p className="auth-footer-text">
                            Don't have an account? <Link to="/signup" state={location.state} className="auth-link">Sign Up</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
