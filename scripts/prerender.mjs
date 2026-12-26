// Runs after `vite build` (see "build" in package.json).
// 1. Writes an HTML file for every page (dist/blog/<id>/index.html and dist/blog/<id>.html, ...)
//    with that page's title, description, share tags, structured data and full text already in it.
// 2. Writes dist/sitemap.xml, dist/robots.txt and dist/llms.txt.
// New blog posts are included automatically from src/data/blogPosts.js.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
if (!SEO_BLOCK.test(template) || !template.includes('<!--app-html-->')) {
    throw new Error('dist/index.html has already been pre-rendered or lost its seo:start/seo:end and <!--app-html--> markers. Run the full \`npm run build\`, not this script alone.');
}

const vite = await createServer({
    root,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false },
});

try {
    const { render, preloadAllPages, getSeo, headTags, seoRoutes, SITE_URL, blogPosts, SEBI_REG_NO, SEBI_REG_CONFIRMED } = await vite.ssrLoadModule('/src/entry-server.jsx');
    await preloadAllPages(); // pages load on demand in the browser; load them all here so each renders in full

    // Public pages (in the sitemap) plus private ones (written with "noindex" so a stray link never ranks them)
    const routes = seoRoutes();
    const privatePaths = ['/auth', '/signup', '/forgot-password', '/reset-password', '/subscription', '/checkout', '/pan-verification'];
    const all = [...routes.map((r) => r.path), ...privatePaths];

    let failed = 0;
    for (const url of all) {
        let body = '';
        try {
            body = render(url);
        } catch (err) {
            failed += 1;
            console.warn(`  ! ${url}: page text not pre-rendered (${err.message.split('\n')[0]}); head tags still written`);
        }
        const html = template
            .replace(SEO_BLOCK, headTags(getSeo(url)))
            .replace('<!--app-html-->', body);
        const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url.slice(1), 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
        // Also dist/blog/<id>.html: some hosts serve /blog/<id> from that file rather than the folder's index.html
        if (url !== '/') fs.writeFileSync(path.join(dist, `${url.slice(1)}.html`), html);
    }

    const today = new Date().toISOString().slice(0, 10);
    const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...routes.map((r) => [
            '  <url>',
            `    <loc>${SITE_URL}${r.path === '/' ? '/' : r.path}</loc>`,
            `    <lastmod>${r.lastmod || today}</lastmod>`,
            `    <priority>${r.priority}</priority>`,
            '  </url>',
        ].join('\n')),
        '</urlset>',
        '',
    ].join('\n');
    fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

    fs.writeFileSync(path.join(dist, 'robots.txt'), [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
    ].join('\n'));

    // llms.txt: a plain-text guide to the site for AI assistants (proposed standard, see llmstxt.org)
    const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));

    // blog-feed.json: the post list the Netlify notify-worker checks every hour to email subscribers about new articles.
    fs.writeFileSync(path.join(dist, 'blog-feed.json'), JSON.stringify({
        posts: posts.map((p) => ({
            id: p.id,
            title: p.title,
            excerpt: p.excerpt || '',
            date: p.date,
            url: p.url || `${SITE_URL}/blog/${p.id}`,
        })),
    }, null, 1));
    fs.writeFileSync(path.join(dist, 'llms.txt'), [
        '# CA Yathesht Jain',
        '',
        `> Website of CA Yathesht Jain, a Chartered Accountant and SEBI Registered Research Analyst (Reg. No. ${SEBI_REG_NO}) `
        + 'in India with 7+ years in trading and investing. It offers research-backed stock ideas (with entry, stop-loss and target) '
        + 'as paid research plans, plus free plain-English articles and quizzes on investing and trading in the Indian stock market.',
        '',
        'All content is for education only and is not investment advice. Investments in the securities market are subject to market risks.',
        '',
        '## Articles',
        '',
        ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.id}): ${p.excerpt || p.category}`),
        '',
        '## Free quizzes',
        '',
        `- [Market IQ quiz](${SITE_URL}/quiz/market-iq): stock market quiz on shares, indices, mutual funds, risk and financial statements, at beginner, intermediate and advanced levels, with every answer explained.`,
        `- [Chart Challenge](${SITE_URL}/quiz/chart-challenge): candlestick and technical analysis quiz on reading prices, patterns, support, resistance and trend lines.`,
        '',
        '## Free calculators',
        '',
        `- [SIP calculator](${SITE_URL}/tools/sip-calculator): estimate what a monthly SIP grows into, with optional yearly step-up; formula explained.`,
        `- [Position size calculator](${SITE_URL}/tools/position-size-calculator): shares to buy from capital, risk %, entry and stop-loss, plus reward-to-risk.`,
        `- [CAGR calculator](${SITE_URL}/tools/cagr-calculator): compound annual growth rate from start value, end value and years.`,
        '',
        '## About',
        '',
        `- [Home](${SITE_URL}/): who CA Yathesht Jain is, how the research works, research plans and pricing, FAQs and contact.`,
        `- [Know Your RA](${SITE_URL}/know-your-ra): CA Yathesht Jain's story, what he trades, his four-step process (business, price, risk, stop-loss) and his promise to clients.`,
        `- [SEBI registration details](${SITE_URL}/registered-research-analyst)`,
        `- [Investor charter](${SITE_URL}/investor-charter)`,
        `- [Standard disclosures](${SITE_URL}/standard-disclosures)`,
        '',
    ].join('\n'));

    if (!SEBI_REG_CONFIRMED) {
        console.warn('\n  ⚠  SEBI registration number is still a PLACEHOLDER. Do not put this build live.'
            + '\n     Put the real number and date in src/data/registration.js and set SEBI_REG_CONFIRMED = true.'
            + '\n     Also update SEBI_REG_NO in tools/quiz-mailer/Code.gs and redeploy it.\n');
    }
    console.log(`Pre-rendered ${all.length - failed}/${all.length} pages; wrote sitemap.xml (${routes.length} URLs), robots.txt, llms.txt and blog-feed.json.`);
} finally {
    await vite.close();
}
