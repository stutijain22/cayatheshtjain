// Search-engine data for every page: title, description, share image and Google structured data.
// Used in the browser (src/components/SeoManager.jsx) and at build time (scripts/prerender.mjs),
// so what Google reads in the HTML file and what the page shows after it loads always match.
//
// A new blog post needs nothing here: it is picked up from src/data/blogPosts.js automatically.

import { blogPosts } from '../data/blogPosts';
import { QUIZZES } from '../data/quizzes';
import { SEBI_REG_NO } from '../data/registration';
import { socialLinks } from '../data/social';
import { TOOLS } from '../screens/tools/toolsList';

// Live address of the site, no trailing slash. Change it here if the domain changes.
export const SITE_URL = 'https://cayatheshtjain.com';
export const SITE_NAME = 'CA Yathesht Jain';
const DEFAULT_IMAGE = '/profile-clean.jpg';
// Pages with their own share card (1200 × 630), shown when the link is shared on WhatsApp, LinkedIn, X…
const PAGE_IMAGES = { '/know-your-ra': '/og/know-your-ra.jpg' };

const PERSON = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'CA Yathesht Jain',
    jobTitle: 'Chartered Accountant and SEBI Registered Research Analyst',
    description: `Chartered Accountant and SEBI Registered Research Analyst (Reg. No. ${SEBI_REG_NO}) with 7+ years in trading and investing.`,
    url: SITE_URL,
    image: `${SITE_URL}/profile-clean.jpg`,
    worksFor: { '@id': `${SITE_URL}/#org` },
    knowsAbout: ['Stock market', 'Fundamental analysis', 'Technical analysis', 'Equity research', 'Mutual funds', 'Risk management', 'Financial statements'],
    // Social profiles from src/data/social.js (only those filled in)
    sameAs: socialLinks().map(([, url]) => url),
    hasCredential: [
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Professional certification', name: 'Chartered Accountant' },
        { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Registration', name: `SEBI Registered Research Analyst (${SEBI_REG_NO})` },
    ],
};

const ORG = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#org`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpg`,
    founder: { '@id': `${SITE_URL}/#person` },
};

const crumbs = (items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
        '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path,
    })),
});

const QUIZ_COPY = {
    'market-iq': {
        title: 'Stock Market Quiz: Test Your Market IQ (Free)',
        description: 'Free stock market quiz for beginners to advanced investors. Questions on shares, Nifty, Sensex, mutual funds, risk and charts, with every answer explained by a SEBI Registered Research Analyst.',
    },
    'chart-challenge': {
        title: 'Candlestick Chart Quiz: The Chart Challenge (Free)',
        description: 'Free candlestick and technical analysis quiz. Read prices, spot support and resistance, trend lines and patterns on real-looking charts, at beginner, intermediate and advanced levels.',
    },
};

const TOOL_COPY = {
    '/tools': ['Free Investing Tools: SIP, Position Size & CAGR Calculators, Quizzes',
        'Free tools for Indian investors and traders: SIP calculator with step-up, position size calculator with stop-loss and reward-to-risk, CAGR calculator, plus a stock market quiz and a candlestick chart quiz.'],
    '/tools/sip-calculator': ['SIP Calculator with Step-Up: Estimate Mutual Fund Returns',
        'Free SIP calculator: see what a monthly SIP could grow into, with an optional yearly step-up, a year-by-year chart and the formula explained. Invested amount vs estimated returns.'],
    '/tools/position-size-calculator': ['Position Size Calculator for Stocks (with Stop-Loss)',
        'Free position size calculator for traders: enter capital, risk per trade, entry and stop-loss to get how many shares to buy, the max loss and the reward-to-risk ratio.'],
    '/tools/cagr-calculator': ['CAGR Calculator: Compound Annual Growth Rate',
        'Free CAGR calculator: find the compound annual growth rate from a starting value, ending value and time period, with absolute return, the formula and a worked example.'],
};

// Simple pages: [path, title, description, indexable]
const PAGES = [
    ['/', 'CA Yathesht Jain | SEBI Registered Research Analyst',
        'CA Yathesht Jain is a Chartered Accountant and SEBI Registered Research Analyst. Research-backed stock ideas with entry, stop-loss and target, plus free market lessons, blogs and quizzes.', true],
    ['/blog', 'Stock Market Blog: Investing & Trading Lessons',
        'Plain-English articles on investing and trading in India: fundamental analysis, annual reports, technical analysis, mutual funds, asset allocation and risk management, by CA Yathesht Jain.', true],
    ['/quiz', 'Free Stock Market Quiz & Chart Challenge',
        'Two free quizzes for Indian investors: the Market IQ quiz on stocks, investing and trading, and the Chart Challenge on candlesticks and technical analysis. Instant answers and a full report.', true],
    ['/know-your-ra', 'Know Your RA: CA Yathesht Jain, SEBI Registered Research Analyst',
        'Meet CA Yathesht Jain, Chartered Accountant and SEBI Registered Research Analyst: why he does research, what he trades (equities, F&O, swing, price action, long-term investing), his four-step process and his promise to you.', true],
    ['/courses', 'Stock Market Courses by a CA & SEBI RA',
        'Upcoming stock market courses by CA Yathesht Jain: market foundations, fundamental analysis the CA way, and technical analysis & swing trading.', true],
    ['/registered-research-analyst', 'SEBI Registered Research Analyst Details', 'Registration details of CA Yathesht Jain, SEBI Registered Research Analyst.', true],
    ['/investor-charter', 'Investor Charter', 'Investor charter for research analyst services, as required by SEBI.', true],
    ['/standard-disclosures', 'Standard Disclosures', 'Standard disclosures for research analyst services by CA Yathesht Jain.', true],
    ['/general-disclaimer', 'General Disclaimer', 'General disclaimer for research analyst services by CA Yathesht Jain.', true],
    ['/grievance-redressal', 'Grievance Redressal', 'How to raise and escalate a complaint about research analyst services.', true],
    ['/escalation-matrix', 'Escalation Matrix', 'Escalation matrix for complaints about research analyst services.', true],
    ['/complaints-data', 'Complaints Data', 'Monthly complaints data for research analyst services, as required by SEBI.', true],
    ['/code-of-conduct', 'Code of Conduct', 'Code of conduct for research analysts.', true],
    ['/mitc', 'Most Important Terms and Conditions', 'Most important terms and conditions (MITC) for research analyst services.', true],
    ['/privacy-policy', 'Privacy Policy', 'Privacy policy of cayatheshtjain.com.', true],
    ['/terms-of-use', 'Terms of Use', 'Terms of use of cayatheshtjain.com.', true],
    ['/refund', 'Refund Policy', 'Refund policy for research analyst services.', true],
    ['/bank-account-details', 'Bank Account Details', 'Bank account details for paying research analyst fees.', true],
    // Private or form pages: kept out of Google
    ['/auth', 'Log in', 'Log in to your account.', false],
    ['/signup', 'Sign up', 'Create an account.', false],
    ['/forgot-password', 'Reset password', 'Reset your password.', false],
    ['/reset-password', 'Set a new password', 'Set a new password.', false],
    ['/subscription', 'Email updates', 'Confirm or cancel your email updates.', false],
    ['/checkout', 'Checkout', 'Checkout.', false],
    ['/pan-verification', 'KYC verification', 'KYC verification.', false],
];

const withName = (t) => (t.includes(SITE_NAME) ? t : `${t} | ${SITE_NAME}`);

/** SEO data for a path. Returns { title, description, path, image, type, index, jsonLd[] }. */
export function getSeo(pathname) {
    const path = (pathname || '/').replace(/\/+$/, '') || '/';

    // Blog article
    const blog = path.match(/^\/blog\/([^/]+)$/);
    if (blog) {
        const post = blogPosts.find((p) => p.id === blog[1]);
        if (post) {
            const url = `${SITE_URL}${path}`;
            // Link previews (WhatsApp, LinkedIn) use the PNG kept next to each page's WebP image
            const image = post.image ? post.image.replace(/\.webp$/, '.png') : DEFAULT_IMAGE;
            return {
                title: withName(post.title),
                description: post.excerpt || post.title,
                path, image, type: 'article', index: true,
                published: post.date,
                jsonLd: [
                    {
                        '@type': 'BlogPosting',
                        '@id': `${url}#article`,
                        headline: post.title,
                        description: post.excerpt,
                        image: { '@type': 'ImageObject', url: SITE_URL + image, caption: post.imageAlt || post.title },
                        datePublished: post.date,
                        dateModified: post.updated || post.date,
                        articleSection: post.category,
                        timeRequired: post.readTime ? `PT${post.readTime}M` : undefined,
                        inLanguage: 'en-IN',
                        mainEntityOfPage: url,
                        author: PERSON,
                        publisher: { '@id': `${SITE_URL}/#org` },
                    },
                    ORG,
                    crumbs([['Home', '/'], ['Blog', '/blog'], [post.title, path]]),
                ],
            };
        }
    }

    // Single quiz page
    const quizMatch = path.match(/^\/quiz\/([^/]+)$/);
    if (quizMatch && QUIZ_COPY[quizMatch[1]]) {
        const quiz = QUIZZES.find((q) => q.id === quizMatch[1]);
        const copy = QUIZ_COPY[quizMatch[1]];
        return {
            title: withName(copy.title),
            description: copy.description,
            path, image: DEFAULT_IMAGE, type: 'website', index: true,
            jsonLd: [
                {
                    '@type': 'Quiz',
                    name: copy.title,
                    description: copy.description,
                    about: quiz?.blurb,
                    educationalLevel: 'Beginner to advanced',
                    inLanguage: 'en-IN',
                    isAccessibleForFree: true,
                    url: SITE_URL + path,
                    author: PERSON,
                },
                crumbs([['Home', '/'], ['Quiz', '/quiz'], [quiz?.title || copy.title, path]]),
            ],
        };
    }

    // Free calculators
    if (TOOL_COPY[path]) {
        const [title, description] = TOOL_COPY[path];
        const tool = TOOLS.find((t) => t.path === path);
        const jsonLd = [crumbs(path === '/tools' ? [['Home', '/'], ['Free tools', '/tools']] : [['Home', '/'], ['Free tools', '/tools'], [tool.name, path]])];
        if (tool) {
            jsonLd.unshift({
                '@type': 'WebApplication',
                name: tool.name,
                description,
                url: SITE_URL + path,
                applicationCategory: 'FinanceApplication',
                operatingSystem: 'Any (web browser)',
                isAccessibleForFree: true,
                offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
                inLanguage: 'en-IN',
                author: { '@id': `${SITE_URL}/#person` },
            }, PERSON, ORG);
        } else {
            jsonLd.unshift({
                '@type': 'CollectionPage', name: title, url: SITE_URL + path,
                hasPart: TOOLS.map((t) => ({ '@type': 'WebApplication', name: t.name, url: SITE_URL + t.path })),
            });
        }
        return { title: withName(title), description, path, image: DEFAULT_IMAGE, type: 'website', index: true, jsonLd };
    }

    const page = PAGES.find(([p]) => p === path);
    if (page) {
        const [, title, description, index] = page;
        const jsonLd = [];
        if (path === '/') {
            jsonLd.push(
                { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#org` } },
                ORG,
                PERSON,
            );
        } else if (path === '/blog') {
            jsonLd.push(
                {
                    '@type': 'Blog',
                    name: `${SITE_NAME} Blog`,
                    url: `${SITE_URL}/blog`,
                    author: PERSON,
                    blogPost: blogPosts.map((p) => ({
                        '@type': 'BlogPosting', headline: p.title, url: `${SITE_URL}/blog/${p.id}`, datePublished: p.date,
                    })),
                },
                crumbs([['Home', '/'], ['Blog', '/blog']]),
            );
        } else if (path === '/know-your-ra') {
            jsonLd.push(
                { '@type': 'ProfilePage', name: title, url: `${SITE_URL}${path}`, inLanguage: 'en-IN', mainEntity: PERSON, primaryImageOfPage: `${SITE_URL}/og/know-your-ra.jpg` },
                crumbs([['Home', '/'], ['Know Your RA', path]]),
            );
        } else if (index) {
            jsonLd.push(crumbs([['Home', '/'], [title, path]]));
        }
        const image = PAGE_IMAGES[path] || DEFAULT_IMAGE;
        return { title: path === '/' ? title : withName(title), description, path, image, type: 'website', index, jsonLd };
    }

    // Unknown path (404)
    return { title: `Page not found | ${SITE_NAME}`, description: '', path, image: DEFAULT_IMAGE, type: 'website', index: false, jsonLd: [] };
}

/** Every path that should be pre-rendered and listed in the sitemap. */
export function seoRoutes() {
    const posts = blogPosts.map((p) => ({ path: `/blog/${p.id}`, lastmod: p.updated || p.date, priority: '0.8' }));
    const newest = posts.map((p) => p.lastmod).sort().pop();
    return [
        { path: '/', lastmod: newest, priority: '1.0' },
        { path: '/blog', lastmod: newest, priority: '0.9' },
        ...posts,
        { path: '/quiz', priority: '0.9' },
        ...Object.keys(QUIZ_COPY).map((id) => ({ path: `/quiz/${id}`, priority: '0.8' })),
        { path: '/tools', priority: '0.8' },
        ...TOOLS.map((t) => ({ path: t.path, priority: '0.8' })),
        ...PAGES.filter(([p, , , index]) => index && !['/', '/blog', '/quiz'].includes(p)).map(([p]) => ({
            path: p, priority: p === '/know-your-ra' ? '0.8' : p === '/courses' ? '0.7' : '0.3',
        })),
    ];
}

/** The <head> tags for a page, as an HTML string (used by the build script). */
export function headTags(seo) {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const url = SITE_URL + (seo.path === '/' ? '/' : seo.path);
    const image = SITE_URL + seo.image;
    const tags = [
        `<title>${esc(seo.title)}</title>`,
        `<meta name="description" content="${esc(seo.description)}" />`,
        `<meta name="robots" content="${seo.index ? 'index, follow, max-image-preview:large' : 'noindex, follow'}" />`,
        `<link rel="canonical" href="${esc(url)}" />`,
        `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
        `<meta property="og:type" content="${seo.type}" />`,
        `<meta property="og:title" content="${esc(seo.title)}" />`,
        `<meta property="og:description" content="${esc(seo.description)}" />`,
        `<meta property="og:url" content="${esc(url)}" />`,
        `<meta property="og:image" content="${esc(image)}" />`,
        `<meta property="og:locale" content="en_IN" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<meta name="twitter:title" content="${esc(seo.title)}" />`,
        `<meta name="twitter:description" content="${esc(seo.description)}" />`,
        `<meta name="twitter:image" content="${esc(image)}" />`,
    ];
    if (seo.published) tags.push(`<meta property="article:published_time" content="${seo.published}" />`);
    if (seo.jsonLd.length) {
        const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd }).replace(/</g, '\\u003c');
        tags.push(`<script type="application/ld+json" id="seo-jsonld">${ld}</script>`);
    }
    return tags.join('\n    ');
}
