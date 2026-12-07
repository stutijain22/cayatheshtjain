import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { levelFor, TIERS } from '../../data/quizzes';
import { blogPosts } from '../../data/blogPosts';
import { PLANS, formatINRShort } from '../../data/plans';
import QuizChart from './QuizChart';
import { SEBI_REG_NO } from '../../data/registration';

// Google Apps Script mailer (see tools/quiz-mailer/README.md). It emails the reader their result from
// tradewithyathesht@gmail.com and sends a lead email. Paste the deployed Web app URL (ending in /exec) here.
const QUIZ_MAILER_URL = 'https://script.google.com/macros/s/AKfycbzsDhjnv0u957_kMgFciePDA1uQqYfxepN2tIUbuG8FtBMZaJR1GdWOsMTYiqXG9ZgrZA/exec';

// Fallback while QUIZ_MAILER_URL is empty: FormSubmit delivers the lead to this inbox
// (its `_autoresponse` to the reader is not reliably delivered).
const QUIZ_TO_EMAIL = 'tradewithyathesht@gmail.com';
const QUIZ_ENDPOINT = `https://formsubmit.co/ajax/${QUIZ_TO_EMAIL}`;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MONTHS = { 'Yearly': 12, '6 Months': 6, '3 Months': 3 };
const perMonth = (p) => p.price / (MONTHS[p.duration] || parseInt(p.duration, 10) || 12);
const RULE = '────────────────────────────';

// Plain-text email the reader receives (FormSubmit `_autoresponse`): score, a short intro to
// CA Yathesht Jain and his services, every answer explained, then contact details and disclaimers.
const buildReport = (quiz, answers, score, level, name) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const total = quiz.questions.length;
    const lines = [
        `Hi ${name},`,
        '',
        `Thank you for taking the ${quiz.title} on our website. Here are your results.`,
        '',
        RULE,
        `YOUR SCORE: ${score}/${total}`,
        `YOUR LEVEL: ${level.name}`,
        RULE,
        level.note,
        '',
        '',
        'ABOUT CA YATHESHT JAIN',
        RULE,
        `Yathesht Jain is a Chartered Accountant and a SEBI Registered Research Analyst (Reg. No. ${SEBI_REG_NO}) with 7+ years in trading and investing. He studies businesses the way a CA reads a balance sheet, and turns that work into clear, research-backed stock ideas for everyday investors.`,
        '',
        '',
        'HOW WE CAN HELP',
        RULE,
        '• Research plans: stock ideas backed by detailed research reports, with buy & sell alerts and regular market updates.',
    ];
    PLANS.forEach((p) => {
        lines.push(`    – ${p.name} (${p.duration}): ${formatINRShort(p.price)}  ·  about ${formatINRShort(Math.round(perMonth(p)))}/month`);
    });
    lines.push(
        `    See the plans: ${origin}/#pricing`,
        `• Free learning: simple, honest guides on stocks, charts and investing at ${origin}/blog`,
        `• Courses: coming soon. Get notified at ${origin}/courses`,
        '',
        '',
        'YOUR ANSWERS, EXPLAINED',
        RULE,
    );
    const reads = new Set();
    quiz.questions.forEach((item, i) => {
        const mine = answers[i];
        const ok = mine === item.answer;
        lines.push('');
        lines.push(`${i + 1}. ${item.q}`);
        lines.push(`   ${ok ? '✓' : '✗'} Your answer: ${item.options[mine] ?? '—'}`);
        if (!ok) lines.push(`   Correct answer: ${item.options[item.answer]}`);
        lines.push(`   Why: ${item.why}`);
        if (!ok && item.article) reads.add(item.article);
    });
    const recs = [...reads].map((id) => blogPosts.find((p) => p.id === id)).filter(Boolean);
    if (recs.length) {
        lines.push('', '', 'READ NEXT', RULE);
        recs.forEach((p) => lines.push(`• ${p.title}: ${origin}/blog/${p.id}`));
    }
    lines.push(
        '',
        '',
        'Questions? Write to us at cayathesht@gmail.com. We would love to hear from you.',
        '',
        'Warm regards,',
        'CA Yathesht Jain',
        'SEBI Registered Research Analyst',
        origin,
        '',
        RULE,
        'This quiz and email are for education only and are not investment advice. Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Registration granted by SEBI and certification from NISM in no way guarantee the performance of the intermediary or provide any assurance of returns to investors.',
    );
    return lines.join('\n');
};

const QuizEngine = ({ quiz: base, onExplore }) => {
    const [tier, setTier] = useState(null); // beginner | intermediate | advanced
    const tierInfo = TIERS.find((t) => t.id === tier) || TIERS[0];
    const quiz = {
        ...base,
        tier: tierInfo,
        questions: base.tiers[tierInfo.id],
        title: `${base.title} · ${tierInfo.name}`, // no emoji: email subjects drop it
    };
    const [step, setStep] = useState('intro'); // intro | play | result
    const [idx, setIdx] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [consent, setConsent] = useState(false);
    const [status, setStatus] = useState(''); // '', sending, sent, error, invalid

    const item = quiz.questions[idx];
    const picked = answers[idx];
    const score = answers.reduce((s, a, i) => s + (a === quiz.questions[i].answer ? 1 : 0), 0);
    const level = levelFor(quiz, score, quiz.questions.length);
    const total = quiz.questions.length;

    const restart = () => {
        setStep('intro'); setIdx(0); setAnswers([]); setStatus('');
    };
    const pick = (i) => {
        if (picked != null) return;
        const next = [...answers];
        next[idx] = i;
        setAnswers(next);
        // no right/wrong shown during the quiz: results are unlocked by email at the end
        window.setTimeout(() => {
            if (idx === total - 1) setStep('result');
            else setIdx(idx + 1);
        }, 420);
    };

    const send = (e) => {
        if (e) e.preventDefault();
        if (!name.trim() || !EMAIL_RE.test(email) || !consent) { setStatus('invalid'); return; }
        setStatus('sending');
        if (QUIZ_MAILER_URL) {
            const MONTHS = { 'Yearly': 12, '6 Months': 6, '3 Months': 3 };
            const payload = {
                name: name.trim(),
                email,
                quizTitle: quiz.title,
                score,
                total,
                level: level.name,
                levelNote: level.note,
                answers: quiz.questions.map((q, i) => {
                    const post = q.article ? blogPosts.find((p) => p.id === q.article) : null;
                    return {
                        q: q.q,
                        yours: (q.emailOptions || q.options)[answers[i]] ?? '—',
                        correct: (q.emailOptions || q.options)[q.answer],
                        ok: answers[i] === q.answer,
                        why: q.why,
                        read: post ? post.id : '',
                        readTitle: post ? post.title : '',
                    };
                }),
                plans: PLANS.map((p) => ({
                    name: p.name,
                    duration: p.duration,
                    price: p.price,
                    perMonth: Math.round(p.price / (MONTHS[p.duration] || 12)),
                })),
            };
            // text/plain keeps this a "simple" request (no CORS preflight), which Apps Script needs
            fetch(QUIZ_MAILER_URL, { method: 'POST', body: JSON.stringify(payload) })
                .then((res) => res.json())
                .then((d) => setStatus(d && d.ok ? 'sent' : 'error'))
                .catch(() => setStatus('error'));
            return;
        }
        const summary = quiz.questions.map((q, i) => `${i + 1}. ${answers[i] === q.answer ? '✓' : '✗'} ${q.options[answers[i]] ?? '—'}`).join('\n');
        fetch(QUIZ_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                name: name.trim(),
                email,
                Quiz: quiz.title,
                Score: `${score}/${total}`,
                Level: level.name,
                Answers: summary,
                'Consent to email': 'Yes',
                _subject: `New quiz lead: ${name.trim()} scored ${score}/${total} (${quiz.title})`,
                _template: 'table',
                _captcha: 'false',
                _autoresponse: buildReport(quiz, answers, score, level, name.trim()),
            }),
        })
            .then((res) => res.json().catch(() => ({})).then((d) => ({ ok: res.ok, d })))
            .then(({ ok, d }) => setStatus(ok && String(d.success) === 'true' ? 'sent' : 'error'))
            .catch(() => setStatus('error'));
    };

    if (step === 'intro') {
        return (
            <div className="qe-intro">
                <span className="qe-chip">Pick your level · about 2 minutes</span>
                <h3 className="qe-title">{base.title}</h3>
                <p className="qe-blurb">{base.blurb}</p>
                <div className="qe-tiers" role="radiogroup" aria-label="Choose a level">
                    {TIERS.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            role="radio"
                            aria-checked={tier === t.id}
                            className={`qe-tier ${t.id} ${tier === t.id ? 'on' : ''}`}
                            onClick={() => setTier(t.id)}
                        >
                            <span className="qe-tier-emoji" aria-hidden="true">{t.emoji}</span>
                            <span className="qe-tier-name">{t.name}</span>
                            <span className="qe-tier-tag">{t.tag} · {base.tiers[t.id].length} Qs</span>
                            <span className="qe-tier-sub">{t.sub}</span>
                        </button>
                    ))}
                </div>
                <button type="button" className="qe-btn" onClick={() => setStep('play')} disabled={!tier}>
                    {tier ? <>Let's go <span aria-hidden="true">→</span></> : 'Pick a level to start'}
                </button>
                <p className="qe-fine">Your score, level and every answer explained are emailed to you at the end.</p>
            </div>
        );
    }

    if (step === 'play') {
        return (
            <div className="qe-play" key={idx}>
                <div className="qe-progress" aria-hidden="true"><span style={{ width: `${((idx + (picked != null ? 1 : 0)) / total) * 100}%` }} /></div>
                <div className="qe-meta"><span>{tierInfo.emoji} {tierInfo.name} · Q {idx + 1} of {total}</span><span>{total - idx - (picked != null ? 1 : 0)} to go</span></div>
                {item.round && <span className="qe-round">{item.round}</span>}
                {item.chart && (
                    <div className={`qe-board ${item.chart.taps || (item.chart.levels || []).some((l) => l.id) ? 'tap' : ''}`}>
                        <QuizChart chart={item.chart} picked={picked} onPick={pick} />
                    </div>
                )}
                <h3 className="qe-q">{item.q}</h3>
                {item.optionCharts ? (
                    <div className="qe-options charts" role="group" aria-label="Answers">
                        {item.optionCharts.map((c, i) => (
                            <button
                                key={i}
                                type="button"
                                className={`qe-chartopt ${picked === i ? 'sel' : ''}`}
                                onClick={() => pick(i)}
                                disabled={picked != null}
                                aria-label={item.options[i]}
                            >
                                <QuizChart chart={c} mini />
                                <span className="qe-letter">{String.fromCharCode(65 + i)}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className={`qe-options ${item.chart && item.chart.taps ? 'row' : ''}`} role="group" aria-label="Answers">
                        {item.options.map((o, i) => (
                            <button
                                key={o}
                                type="button"
                                className={`qe-opt ${picked === i ? 'sel' : ''}`}
                                onClick={() => pick(i)}
                                disabled={picked != null}
                            >
                                <span className="qe-letter">{String.fromCharCode(65 + i)}</span>{o}
                            </button>
                        ))}
                    </div>
                )}
                {item.chart && (item.chart.taps || (item.chart.levels || []).some((l) => l.id)) && picked == null && (
                    <p className="qe-hint">Tap it on the chart, or use the buttons.</p>
                )}
            </div>
        );
    }

    // result: locked until the report is emailed
    const unlocked = status === 'sent' || status === 'error';
    return (
        <div className="qe-result">
            <span className={`qe-tier-pill ${tierInfo.id}`}>{tierInfo.emoji} {tierInfo.name}</span>
            <div className={`qe-scorecard ${unlocked ? 'open' : 'locked'}`} aria-live="polite">
                {unlocked ? (
                    <>
                        <span className="qe-score">{score}<small>/{total}</small></span>
                        <span className="qe-level">{level.name}</span>
                        <p className="qe-note">{level.note}</p>
                    </>
                ) : (
                    <>
                        <span className="qe-score blur" aria-hidden="true">?<small>/{total}</small></span>
                        <span className="qe-lock" aria-hidden="true">🔒</span>
                        <h3 className="qe-ready">Your results are ready</h3>
                        <p className="qe-note">Enter your email to unlock your score, your level and every answer explained.</p>
                    </>
                )}
            </div>

            {status === 'sent' && (
                <div className="qe-sent">
                    <strong>📩 Full report sent to {email}</strong>
                    <span>Every answer explained, plus what to read next. Check your spam folder if you don't see it in a few minutes.</span>
                </div>
            )}
            {status === 'error' && (
                <div className="qe-sent warn">
                    <strong>We couldn't email your report just now.</strong>
                    <span>Your score is above. <button type="button" className="qe-retry" onClick={send}>Try emailing it again</button></span>
                </div>
            )}

            {!unlocked && (
                <form className="qe-form" onSubmit={send} noValidate>
                    <span className="qe-form-head">Unlock my results</span>
                    <div className="qe-fields">
                        <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Your name" autoComplete="name" />
                        <input type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Your email" autoComplete="email" />
                    </div>
                    <label className="qe-consent">
                        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                        <span>I agree to receive my quiz report and occasional educational emails from CA Yathesht Jain. I can unsubscribe anytime. See the <Link to="/privacy-policy">Privacy Policy</Link>.</span>
                    </label>
                    {status === 'invalid' && <p className="qe-error">Please add your name, a valid email and tick the consent box.</p>}
                    <button type="submit" className="qe-btn" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Unlocking…' : 'Email & unlock my results'} <span aria-hidden="true">→</span>
                    </button>
                </form>
            )}

            <div className="qe-after">
                <button type="button" className="qe-link" onClick={restart}>Retake quiz</button>
                {onExplore && <button type="button" className="qe-link" onClick={onExplore}>Try the other quiz</button>}
            </div>
            <small className="qe-disclaimer">For education only. Not investment advice.</small>
        </div>
    );
};

export default QuizEngine;
