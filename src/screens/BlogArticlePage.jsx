import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import { ARTICLES, HEADER_ART } from './blog/articles';
import { BlogCard } from './BlogPage';
import './Blog.css';
import './BlogArticle.css';
import { SEBI_REG_NO } from '../data/registration';

const formatDate = (iso) =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

// Switches for the two article extras
const SHOW_QUICK_ANSWER = true;
const SHOW_AUTHOR_BOX = true;

const QuickAnswer = ({ text }) => (
    <aside className="ba-quick" aria-label="Quick answer">
        <span className="ba-quick-kicker">Quick answer</span>
        <p>{text}</p>
    </aside>
);

const AuthorBox = () => (
    <section className="ba-author" aria-label="About the author">
        <div className="ba-author-mono" aria-hidden="true">CA</div>
        <div className="ba-author-text">
            <span className="ba-author-kicker">Written by</span>
            <h2 className="ba-author-name">CA Yathesht Jain</h2>
            <p className="ba-author-cred">Chartered Accountant · SEBI Registered Research Analyst ({SEBI_REG_NO})</p>
            <p className="ba-author-bio">
                7+ years in trading and investing. He studies businesses the way a CA reads a balance sheet,
                and writes these guides to make the market simpler for everyday investors.
            </p>
            <Link to="/registered-research-analyst" className="ba-author-link">View SEBI registration details →</Link>
        </div>
    </section>
);

// Up to three other on-site articles: same category first, then the newest.
const relatedTo = (post) => blogPosts
    .filter((p) => p.id !== post.id && ARTICLES[p.id])
    .sort((a, b) => (b.category === post.category) - (a.category === post.category) || b.date.localeCompare(a.date))
    .slice(0, 3);

const BlogArticlePage = () => {
    const { id } = useParams();
    const post = blogPosts.find((p) => p.id === id);
    const Body = ARTICLES[id];
    const Art = HEADER_ART[id];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!post || !Body) {
        return (
            <div className="blog-page ba-missing">
                <div className="container">
                    <h1>Article not found</h1>
                    <p>This article may have moved or is no longer available.</p>
                    <Link to="/blog" className="ba-back">← Back to Blog</Link>
                </div>
            </div>
        );
    }

    return (
        <div className={`blog-page ba-page ${post.theme === 'dark' ? 'ba-dark' : ''}`}>
            <header className="ba-head">
                <div className="blog-hero-grid" aria-hidden="true" />
                <div className={`container ba-head-inner ${Art ? 'has-art' : ''}`}>
                    <div className="ba-head-text">
                        <Link to="/blog" className="ba-back light">← All articles</Link>
                        <span className="blog-eyebrow">{post.category}</span>
                        <h1 className="ba-title">{post.title}</h1>
                        <div className="ba-meta">
                            <span>{formatDate(post.date)}</span>
                            <i aria-hidden="true" />
                            <span>{post.author}</span>
                            {post.readTime && <><i aria-hidden="true" /><span>{post.readTime} min read</span></>}
                        </div>
                    </div>
                    {Art && <div className="ba-head-art"><Art /></div>}
                </div>
            </header>

            <article className="ba-body">
                {SHOW_QUICK_ANSWER && post.summary && <QuickAnswer text={post.summary} />}
                <Body />
                {SHOW_AUTHOR_BOX && <AuthorBox />}
                <div className="ba-end">
                    <Link to="/blog" className="ba-back">← Back to all articles</Link>
                </div>
            </article>

            <section className="ba-more" aria-labelledby="ba-more-title">
                <div className="container">
                    <h2 id="ba-more-title" className="ba-more-title">Keep reading</h2>
                    <div className="blog-grid">
                        {relatedTo(post).map((p, i) => <BlogCard key={p.id} post={p} dark={post.theme === 'dark' ? i % 2 === 0 : i % 2 === 1} />)}
                    </div>
                    <p className="ba-more-quiz">
                        Think you've got it? <Link to={post.category === 'Technical Analysis' ? '/quiz/chart-challenge' : '/quiz/market-iq'}>
                            Test yourself with the free {post.category === 'Technical Analysis' ? 'Chart Challenge' : 'Market IQ quiz'} →
                        </Link>
                    </p>
                </div>
            </section>
        </div>
    );
};

export default BlogArticlePage;
