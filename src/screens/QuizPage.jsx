import React from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { QuizHub } from '../components/quiz/QuizHub';
import { blogPosts } from '../data/blogPosts';
import '../components/quiz/Quiz.css';

// Page text per quiz. It gives search engines (and readers) something to read beyond the quiz itself.
const COPY = {
    'market-iq': {
        eyebrow: 'Free stock market quiz · 2 minutes',
        title: <>How <em>market-ready</em> are you?</>,
        sub: 'Quick questions on shares, investing, trading and charts. Instant answers, a score at the end, and a full report in your inbox.',
        about: 'The Market IQ quiz checks how well you know the Indian stock market, from the very basics to the ideas professional investors use every day.',
        topics: [
            'What a share is and how stock exchanges (NSE, BSE) and indices (Nifty 50, Sensex) work',
            'Mutual funds, NAV and expense ratios',
            'Risk, stop-losses and position sizing',
            'Reading a company’s financial statements and annual report',
            'Asset classes: equity, fixed income, gold and real estate',
        ],
        articles: ['where-should-your-money-live', 'mutual-funds-101', 'position-sizing-the-boring-skill'],
    },
    'chart-challenge': {
        eyebrow: 'Free candlestick chart quiz · 2 minutes',
        title: <>Can you <em>read the chart?</em></>,
        sub: 'Read prices, tap candles, pick charts and spot the lines. Every round is a new game, with each answer explained.',
        about: 'The Chart Challenge is a hands-on technical analysis quiz: instead of memorising definitions, you read real-looking candlestick charts and make the call.',
        topics: [
            'Reading open, high, low and close from a candlestick',
            'Spotting bullish and bearish candlestick patterns',
            'Finding support and resistance levels',
            'Drawing trend lines and recognising trends',
            'Volume and moving averages',
        ],
        articles: ['technical-analysis-decoded', 'position-sizing-the-boring-skill'],
    },
};

/* Shareable pages: /quiz, /quiz/market-iq, /quiz/chart-challenge (old links: /quiz?q=chart-challenge) */
const QuizPage = () => {
    const { quizId } = useParams();
    const [params] = useSearchParams();
    const wanted = quizId || params.get('q');
    const initial = wanted === 'chart-challenge' ? 'chart-challenge' : 'market-iq';
    const copy = COPY[initial];
    const reads = copy.articles.map((id) => blogPosts.find((p) => p.id === id)).filter(Boolean);
    const other = initial === 'market-iq' ? 'chart-challenge' : 'market-iq';

    return (
        <div className="qp">
            <section className="qp-hero">
                <span className="qp-orb" aria-hidden="true" />
                <div className="container">
                    <span className="qp-eyebrow">{copy.eyebrow}</span>
                    <h1 className="qp-title">{copy.title}</h1>
                    <p className="qp-sub">{copy.sub}</p>
                </div>
            </section>
            <section className="qp-body">
                <div className="qp-card">
                    <QuizHub key={initial} initial={initial} />
                </div>
            </section>
            <section className="qp-about">
                <div className="qp-about-inner">
                    <h2>What this quiz covers</h2>
                    <p>{copy.about} Pick your level (Beginner, Intermediate or Advanced), answer at your own pace, then see every answer explained by CA Yathesht Jain, a Chartered Accountant and SEBI Registered Research Analyst.</p>
                    <ul>
                        {copy.topics.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                    {reads.length > 0 && (
                        <>
                            <h3>Read before (or after) you play</h3>
                            <ul className="qp-reads">
                                {reads.map((p) => (
                                    <li key={p.id}><Link to={`/blog/${p.id}`}>{p.title}</Link></li>
                                ))}
                            </ul>
                        </>
                    )}
                    <p className="qp-other">
                        Want another round? Try the <Link to={`/quiz/${other}`}>{other === 'chart-challenge' ? 'Chart Challenge' : 'Market IQ quiz'}</Link>.
                    </p>
                    <p className="qp-note">This quiz is for education only and is not investment advice.</p>
                </div>
            </section>
        </div>
    );
};

export default QuizPage;
