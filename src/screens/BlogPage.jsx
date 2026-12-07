import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Reveal from '../components/Reveal';
import DatePicker from '../components/DatePicker';
import { blogPosts, BLOG_CATEGORIES } from '../data/blogPosts';
import { ARTICLES } from './blog/articles';
import './Blog.css';

// New-article sign-ups (same FormSubmit setup as the contact form)
const SUBSCRIBE_TO_EMAIL = 'tradewithyathesht@gmail.com';
const SUBSCRIBE_ENDPOINT = `https://formsubmit.co/ajax/${SUBSCRIBE_TO_EMAIL}`;

const formatDate = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const Icon = {
    search: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
    ),
    calendar: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    ),
    user: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
        </svg>
    ),
    clock: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
    ),
    book: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" />
        </svg>
    ),
};

export const BlogCard = ({ post, dark }) => {
    const onSite = Boolean(ARTICLES[post.id]);
    const Wrapper = onSite ? Link : post.url ? 'a' : 'div';
    const linkProps = onSite
        ? { to: `/blog/${post.id}` }
        : post.url ? { href: post.url, target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
        <Wrapper className={`blog-card bc ${dark ? 'is-dark' : 'is-light'}`} {...linkProps}>
            <div className="bc-media">
                {post.image ? <img src={post.image} alt={post.imageAlt || post.title} loading="lazy" /> : <div className="blog-card-media-fallback">{Icon.book}</div>}
            </div>
            <div className="bc-body">
                {post.category && <span className="bc-cat">{post.category}</span>}
                <h3 className="bc-title">{post.title}</h3>
                {post.excerpt && <p className="bc-excerpt">{post.excerpt}</p>}
                <div className="bc-foot">
                    <span className="bc-meta">
                        {formatDate(post.date)}
                        {post.readTime && <><i aria-hidden="true" />{post.readTime} min read</>}
                    </span>
                    {(onSite || post.url) && <span className="bc-read">Read <span aria-hidden="true">→</span></span>}
                </div>
            </div>
        </Wrapper>
    );
};

// The newest article, shown large at the top like a magazine's cover story
const CoverStory = ({ post }) => {
    const onSite = Boolean(ARTICLES[post.id]);
    const Wrapper = onSite ? Link : post.url ? 'a' : 'div';
    const linkProps = onSite
        ? { to: `/blog/${post.id}` }
        : post.url ? { href: post.url, target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
        <Wrapper className="bj-cover" {...linkProps}>
            <div className="bj-cover-media">
                {post.image ? <img src={post.image} alt={post.imageAlt || post.title} /> : <div className="blog-card-media-fallback">{Icon.book}</div>}
            </div>
            <div className="bj-cover-body">
                <span className="bj-cover-kicker">Cover story{post.category ? ` · ${post.category}` : ''}</span>
                <h2 className="bj-cover-title">{post.title}</h2>
                {post.excerpt && <p className="bj-cover-excerpt">{post.excerpt}</p>}
                <div className="bj-cover-foot">
                    <span className="bc-meta">
                        {formatDate(post.date)}
                        {post.readTime && <><i aria-hidden="true" />{post.readTime} min read</>}
                    </span>
                    {(onSite || post.url) && <span className="bj-cover-read">Read the story <span aria-hidden="true">→</span></span>}
                </div>
            </div>
        </Wrapper>
    );
};

const BlogPage = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [date, setDate] = useState('');
    const [category, setCategory] = useState('All');
    const [subEmail, setSubEmail] = useState('');
    const [subStatus, setSubStatus] = useState(''); // '', 'sending', 'done', 'error'

    const subscribe = (e) => {
        e.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subEmail)) { setSubStatus('invalid'); return; }
        setSubStatus('sending');
        fetch(SUBSCRIBE_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                email: subEmail,
                'Request': 'Email me when new blog articles are published',
                _subject: 'New blog subscriber',
                _template: 'table',
                _captcha: 'false',
            }),
        })
            .then((res) => res.json().catch(() => ({})).then((d) => ({ ok: res.ok, d })))
            .then(({ ok, d }) => setSubStatus(ok && String(d.success) === 'true' ? 'done' : 'error'))
            .catch(() => setSubStatus('error'));
    };

    const posts = useMemo(
        () => [...blogPosts].sort((a, b) => b.date.localeCompare(a.date)),
        []
    );

    const categories = useMemo(() => {
        const extra = posts.map((p) => p.category).filter((c) => c && !BLOG_CATEGORIES.includes(c));
        return [...BLOG_CATEGORIES, ...new Set(extra)];
    }, [posts]);

    const filtered = posts.filter((p) => {
        const q = query.trim().toLowerCase();
        const matchesQuery = !q || p.title.toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q) || (p.excerpt || '').toLowerCase().includes(q);
        const matchesDate = !date || p.date === date;
        const matchesCategory = category === 'All' || p.category === category;
        return matchesQuery && matchesDate && matchesCategory;
    });

    const count = (c) => posts.filter((p) => p.category === c).length;
    const edition = posts[0] ? new Date(`${posts[0].date}T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }) : '';
    const hasFilters = query || date || category !== 'All';
    const clearFilters = () => { setQuery(''); setDate(''); setCategory('All'); };

    const subscribeForm = (
        <>
            {subStatus === 'done' ? (
                <p className="blog-sub-done">✓ You're subscribed! {posts.length ? "We'll email you when a new article is out." : "We'll email you when the first article is out."}</p>
            ) : (
                <form className="blog-sub" onSubmit={subscribe} noValidate>
                    <input
                        type="email"
                        value={subEmail}
                        onChange={(e) => setSubEmail(e.target.value)}
                        placeholder="Get new articles in your inbox"
                        aria-label="Email address for new articles"
                    />
                    <button type="submit" disabled={subStatus === 'sending'}>
                        {subStatus === 'sending' ? 'Subscribing…' : 'Subscribe'}
                    </button>
                </form>
            )}
            {subStatus === 'invalid' && <p className="blog-sub-error">Please enter a valid email address.</p>}
            {subStatus === 'error' && <p className="blog-sub-error">Couldn't subscribe just now — please try again.</p>}
        </>
    );

    return (
        <div className="blog-page">
            {/* ---------- Masthead: the blog as a financial journal ---------- */}
            <header className="bj-mast">
                <div className="container">
                    <div className="bj-mast-line">
                        <span>{edition ? `Edition · ${edition}` : 'First edition'}</span>
                        <span className="bj-mast-mid">By CA Yathesht Jain · SEBI Registered Research Analyst</span>
                        <span>{posts.length} {posts.length === 1 ? 'article' : 'articles'}</span>
                    </div>
                    <Reveal direction="up" once>
                        <h1 className="bj-title">The Research <em>Notes</em></h1>
                        <p className="bj-tag">Market insights, stock research and investing lessons, explained simply.</p>
                    </Reveal>
                    <nav className="bj-index" aria-label="Filter articles by topic">
                        <span className="bj-index-label">In this edition</span>
                        {['All', ...categories.filter((c) => count(c) > 0)].map((c) => (
                            <button key={c} type="button" aria-pressed={category === c}
                                className={category === c ? 'is-active' : ''} onClick={() => setCategory(c)}>
                                {c}<sup>{c === 'All' ? posts.length : count(c)}</sup>
                            </button>
                        ))}
                    </nav>
                </div>
            </header>

            <section className="blog-content">
                <div className="container">
                    <div className="blog-filters" id="bj-articles">
                        <label className="blog-search">
                            {Icon.search}
                            <input
                                type="search"
                                placeholder="Search articles"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                aria-label="Search articles"
                            />
                        </label>
                        <DatePicker
                            className="blog-datepicker"
                            value={date}
                            onChange={setDate}
                            markedDates={posts.map((p) => p.date)}
                            placeholder="Select a date"
                        />
                    </div>

                    {filtered.length > 0 ? (
                        <>
                        {!hasFilters && <CoverStory post={filtered[0]} />}
                        {(hasFilters ? filtered : filtered.slice(1)).length > 0 && (
                            <h2 className="blog-section-title bj-section-title">{hasFilters ? 'Matching articles' : 'More in this edition'}</h2>
                        )}
                        <div className="blog-grid">
                            {(hasFilters ? filtered : filtered.slice(1)).map((post, i) => <BlogCard key={post.id} post={post} dark={i % 2 === 1} />)}
                        </div>
                        <div className="blog-subscribe-band">
                            <div className="blog-subscribe-text">
                                <h3>Never miss an article</h3>
                                <p>Get new research notes and investing guides straight to your inbox.</p>
                            </div>
                            <div className="blog-subscribe-form">{subscribeForm}</div>
                        </div>
                        </>
                    ) : (
                        <div className={`blog-empty ${posts.length === 0 ? 'blog-empty-writing' : ''}`}>
                            {posts.length === 0 ? (
                                <>
                                    <div className="blog-paper-stack" aria-hidden="true">
                                        <div className="blog-paper p3" />
                                        <div className="blog-paper p2" />
                                        <div className="blog-paper p1">
                                            <span className="blog-paper-title" />
                                            <span className="blog-paper-line l1" />
                                            <span className="blog-paper-line l2" />
                                            <span className="blog-paper-line l3" />
                                            <svg className="blog-pen" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></svg>
                                        </div>
                                    </div>
                                    <span className="blog-writing">
                                        Writing<span className="blog-dots"><i /><i /><i /></span>
                                    </span>
                                    <h3>Articles are on their way</h3>
                                    <p>
                                        We're preparing our first set of research notes and market insights.
                                        Check back soon — new articles will appear right here.
                                    </p>

                                    {subscribeForm}

                                    <button type="button" className="blog-empty-link" onClick={() => navigate('/')}>
                                        ← Back to Home
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div className="blog-empty-icon">{Icon.book}</div>
                                    <h3>No articles match your search</h3>
                                    <p>Try a different keyword, date or category.</p>
                                    {hasFilters && (
                                        <button type="button" className="blog-empty-btn" onClick={clearFilters}>
                                            Clear filters
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default BlogPage;
