import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import QuizEngine from './QuizEngine';
import { QUIZZES } from '../../data/quizzes';
import './Quiz.css';

/* Two tabs: Market IQ and Chart challenge. Used in the pop-up and on /quiz. */
export const QuizHub = ({ initial = 'market-iq' }) => {
    const [tab, setTab] = useState(initial);
    const quiz = QUIZZES.find((q) => q.id === tab) || QUIZZES[0];
    const other = QUIZZES.find((q) => q.id !== tab);
    return (
        <div className="qh">
            <div className="qh-tabs" role="tablist" aria-label="Choose a quiz">
                {QUIZZES.map((q) => (
                    <button
                        key={q.id}
                        type="button"
                        role="tab"
                        aria-selected={q.id === tab}
                        className={`qh-tab ${q.id === tab ? 'on' : ''}`}
                        onClick={() => setTab(q.id)}
                    >
                        <span aria-hidden="true">{q.id === 'market-iq' ? '🧠' : '🕯️'}</span>{q.title}
                    </button>
                ))}
            </div>
            {/* key resets the engine when switching quizzes */}
            <QuizEngine key={quiz.id} quiz={quiz} onExplore={other ? () => setTab(other.id) : undefined} />
        </div>
    );
};

/* Pop-up wrapper */
export const QuizModal = ({ open, initial, onClose }) => {
    useEffect(() => {
        if (!open) return undefined;
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);
        return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
    }, [open, onClose]);

    if (!open) return null;
    return createPortal(
        <div className="qm" role="dialog" aria-modal="true" aria-label="Quiz" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
            <div className="qm-panel">
                <button type="button" className="qm-close" onClick={onClose} aria-label="Close quiz">✕</button>
                <span className="qm-kicker">Test yourself · 2 min</span>
                <QuizHub initial={initial} />
                <Link className="qm-share" to={initial === 'chart-challenge' ? '/quiz/chart-challenge' : '/quiz/market-iq'} onClick={onClose}>Open as a full page ↗</Link>
            </div>
        </div>,
        document.body,
    );
};
