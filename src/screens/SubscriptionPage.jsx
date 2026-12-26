import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './Project.css';
import Button from '../components/Button';
import { updateSubscription } from '../subscribe';

// Opened from the subscription emails:
//   /subscription?action=confirm&token=...      (link in the "Confirm your subscription" email: confirms right away)
//   /subscription?action=unsubscribe&token=...  (footer of every update email: asks for one click first, so mail
//                                                apps that open links to scan them cannot unsubscribe anyone)
const TOPIC_TEXT = { blog: 'new articles', courses: 'the course launch' };

const SubscriptionPage = () => {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const action = params.get('action');
    const token = params.get('token') || '';
    const linkOk = ['confirm', 'unsubscribe'].includes(action) && /^[a-f0-9]{48}$/.test(token);

    // working | confirmed | ask-unsub | unsubscribed | invalid
    const [stage, setStage] = useState(!linkOk ? 'invalid' : action === 'confirm' ? 'working' : 'ask-unsub');
    const [topics, setTopics] = useState([]);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        if (!linkOk || action !== 'confirm') return;
        let cancelled = false;
        updateSubscription('confirm', token)
            .then((d) => { if (!cancelled) { setTopics(d.topics || []); setStage('confirmed'); } })
            .catch((err) => { if (!cancelled) { setError(err.message); setStage('invalid'); } });
        return () => { cancelled = true; };
    }, [linkOk, action, token]);

    const unsubscribe = async () => {
        setBusy(true);
        setError('');
        try {
            await updateSubscription('unsubscribe', token);
            setStage('unsubscribed');
        } catch (err) {
            setError(err.message);
            if (err.code === 'invalid') setStage('invalid');
        } finally {
            setBusy(false);
        }
    };

    const what = topics.map((t) => TOPIC_TEXT[t]).filter(Boolean).join(' and ') || 'updates';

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
                            <h2 className="auth-title">
                                {stage === 'ask-unsub' || stage === 'unsubscribed' ? 'Unsubscribe' : 'Email Updates'}
                            </h2>
                            {stage === 'working' && <p className="auth-subtitle">Confirming your subscription…</p>}
                            {stage === 'ask-unsub' && <p className="auth-subtitle">Stop all update emails from CA Yathesht Jain?</p>}
                        </div>

                        {stage === 'confirmed' && (
                            <>
                                <p className="auth-success" role="status">
                                    You're subscribed! We'll email you about {what}. Every email has a one-click unsubscribe link.
                                </p>
                                <Button variant="primary" className="auth-submit-btn" onClick={() => navigate('/blog')}>
                                    Read the Blog
                                </Button>
                            </>
                        )}

                        {stage === 'ask-unsub' && (
                            <>
                                {error && <p className="auth-error" role="alert">{error}</p>}
                                <Button variant="primary" className="auth-submit-btn" onClick={unsubscribe} disabled={busy}>
                                    {busy ? 'Unsubscribing…' : 'Yes, unsubscribe me'}
                                </Button>
                            </>
                        )}

                        {stage === 'unsubscribed' && (
                            <p className="auth-success" role="status">
                                You've been unsubscribed and won't get any more update emails. You can subscribe again any time from the blog.
                            </p>
                        )}

                        {stage === 'invalid' && (
                            <p className="auth-error" role="alert">
                                {error || 'This link is invalid or incomplete.'} If you copied it from an email, make sure you copied the whole link.
                            </p>
                        )}

                        <p className="auth-footer-text">
                            <Link to="/" className="auth-link">Back to Home</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionPage;
