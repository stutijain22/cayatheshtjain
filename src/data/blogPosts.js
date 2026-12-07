// Blog articles shown on /blog.
// Add a new object to `blogPosts` to publish an article — the page picks it up automatically.
//
// Example:
// {
//     id: 'q2-gdp-preview',
//     title: "India's Q2 GDP Data: What Should You Expect?",
//     category: 'Finance',              // should match one of BLOG_CATEGORIES
//     date: '2026-11-26',               // YYYY-MM-DD
//     author: 'CA Yathesht Jain',
//     readTime: 5,                      // minutes
//     image: '/blog/q2-gdp.webp',       // put it in public/blog/, plus a .png of the same name for link previews
//     imageAlt: 'What the image shows, in one sentence', // describes the image for Google Images and screen readers
//     url: '',                          // optional: link to an article hosted elsewhere
//     theme: 'dark',                    // optional: alternate dark theme for the article page
//     summary: 'Two sentences that answer the title directly.', // optional: "Quick answer" box at the top (for Google and AI search)
//     // Full on-site articles: write the body in src/screens/blog/ and register it in src/screens/blog/articles.js
// }

export const BLOG_CATEGORIES = [
    'Basics of Stock Market',
    'Finance',
    'Fundamental Analysis',
    'Technical Analysis',
    'Risk Management',
];

export const blogPosts = [
    {
        id: 'technical-analysis-decoded',
        title: 'Technical Analysis, Decoded: How to Read a Chart Like a Pro',
        category: 'Technical Analysis',
        date: '2026-12-04',
        author: 'CA Yathesht Jain',
        readTime: 6,
        image: '/blog/technical-analysis-decoded.webp',
        imageAlt: "Price tells a story, learn to read it: a rising candlestick chart with a trend line",
        excerpt: 'Candles, six patterns, support and resistance, volume, moving averages and a 5-step routine: how to read a chart like a pro.',
        summary: 'Technical analysis is reading price and volume charts to judge when to buy or sell, based on what the crowd is likely to do next. Its core tools are candlesticks and candle patterns, support and resistance levels, volume, and moving averages and other indicators.',
        theme: 'dark',
    },
    {
        id: 'mutual-funds-101',
        title: "Mutual Funds 101: Who's Actually Handling Your Money?",
        category: 'Finance',
        date: '2026-12-04',
        author: 'CA Yathesht Jain',
        readTime: 6,
        image: '/blog/mutual-funds-101.webp',
        imageAlt: "Pool the money, hire a pro: many investor dots around one mutual fund managed by one professional",
        excerpt: 'Pool the money, hire a pro: what fund managers do, units and NAV, the four kinds of funds, who runs a fund, and the 1% fee that costs lakhs.',
        summary: "A mutual fund pools money from many investors, and a professional fund manager invests it for all of them; you own units, priced each day at the fund's NAV (net asset value). Costs matter: a direct plan skips the distributor's commission, and a fee gap of about 1% a year can cost lakhs over the long run.",
    },
    {
        id: 'position-sizing-the-boring-skill',
        title: 'Position Sizing: The Boring Skill That Keeps Traders Alive',
        category: 'Risk Management',
        date: '2026-12-04',
        author: 'CA Yathesht Jain',
        readTime: 4,
        image: '/blog/position-sizing-the-boring-skill.webp',
        imageAlt: "It's not the trade, it's the size: an all-in account blowing up beside a sized-right account growing steadily",
        excerpt: 'Why traders blow up on size, not stock picks: Rohan vs Aman, the gambler\'s fallacy, and the maths of recovering from a loss.',
        summary: "Position sizing is deciding how much money to risk on each trade. Most traders don't blow up because they pick bad stocks but because they bet too much on one trade; keeping the risk on every trade small lets you survive the losing streaks that every trader hits.",
        theme: 'dark',
    },
    {
        id: 'how-to-read-an-annual-report',
        title: 'How to Read an Annual Report (Without Falling Asleep)',
        category: 'Fundamental Analysis',
        date: '2026-12-03',
        author: 'CA Yathesht Jain',
        readTime: 5,
        image: '/blog/how-to-read-an-annual-report.webp',
        imageAlt: "200+ pages, four that matter: an audited annual report with tabs for the chairman's letter, MD&A, financials and notes",
        excerpt: "200+ pages, four that matter: the cheat sheet for the chairman's letter, MD&A, the big three statements and consolidated numbers.",
        summary: "An annual report is a listed company's audited yearly document, published after the financial year closes. Of its 200+ pages, the parts that matter most are the chairman's letter, the Management Discussion & Analysis (MD&A), the three financial statements, and the consolidated numbers that include the company's subsidiaries.",
    },
    {
        id: 'fundamental-analysis-wealth-creators-vs-destroyers',
        title: 'Fundamental Analysis: Telling Wealth Creators from Wealth Destroyers',
        category: 'Fundamental Analysis',
        date: '2026-12-03',
        author: 'CA Yathesht Jain',
        readTime: 4,
        image: '/blog/fundamental-analysis-wealth-creators-vs-destroyers.webp',
        imageAlt: "Price is what you see, business is what you own: a jagged daily price line following a smooth business value curve",
        excerpt: 'Why price is noise and business is signal: the compounding prize, the companies that burn money, and the clues that tell them apart.',
        summary: "Fundamental analysis means studying the business behind a share, not just its price. Over a day or a month a stock's price is mostly noise, but over three to five years it tends to follow how well the business performs, which is how investors tell long-term wealth creators from wealth destroyers.",
        theme: 'dark',                    // article page uses the site's alternate dark theme
    },
    {
        id: 'where-should-your-money-live',
        title: 'Where Should Your Money Live? The Four Asset Classes, Decoded',
        category: 'Basics of Stock Market',
        date: '2026-12-03',
        author: 'CA Yathesht Jain',
        readTime: 6,
        image: '/blog/where-should-your-money-live.webp',
        imageAlt: "Every rupee needs a job: the four asset classes, fixed income, gold and silver, real estate and equity",
        excerpt: 'Fixed income, equity, real estate and gold: the role each plays, what it really pays, and how to blend them by life stage.',
        summary: 'There are four main asset classes: fixed income (steady interest, lowest risk), gold and silver (a shield in a crisis), real estate (rent plus rising value) and equity (the strongest long-term growth, with the bumpiest ride). The higher the potential return, the bigger the swings, so most investors do best with a blend matched to their goals, age and risk appetite.',
    },
];
