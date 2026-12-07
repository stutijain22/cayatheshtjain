import React from 'react';
import { EnrollPromo } from './PromoBanners';
import { Figure, Quote } from './ArticleParts';

/* ---------- Hero banner: the report and its four tabs ---------- */
const TABS = ['Chairman', 'MD&A', 'Financials', 'Notes'];

export const AnnualReportBanner = () => (
    <div className="ba-banner ar-banner">
        <span className="ba-orb" aria-hidden="true" />
        <div className="ar-banner-grid">
            <div>
                <span className="ba-kicker">How to read an annual report</span>
                <h3 className="ba-banner-title">200+ pages.<br />Four that matter.</h3>
                <p className="ba-banner-sub">Here is exactly where to look.</p>
            </div>
            <div className="ar-book" aria-hidden="true">
                <span className="ar-page back" />
                <span className="ar-page">
                    <svg viewBox="0 0 24 24" className="ar-book-icon"><circle cx="12" cy="12" r="10" /><path d="M7 14l3-3 2 2 5-5" /></svg>
                    <span className="ar-book-kicker">Annual report</span>
                    <span className="ar-book-fy">FY 2025-26</span>
                    <span className="ar-book-lines"><i /><i /><i /></span>
                    <span className="ar-seal">Audited</span>
                </span>
                <span className="ar-tabs">
                    {TABS.map((t, i) => <span key={t} style={{ '--i': i }}>{t}</span>)}
                </span>
            </div>
        </div>
        <div className="ba-banner-foot">
            <span className="ba-sign">CA Yathesht Jain</span>
            <span>Read the source, not the gossip</span>
        </div>
    </div>
);

/* ---------- Cheat sheet ---------- */
const SHEET = [
    ['Financial highlights', 'A quick snapshot', 'Skim', 'skim'],
    ["Chairman's letter", 'Check the vibe', 'Read closely', 'close'],
    ['MD&A', 'The main character', 'Must read', 'must'],
    ['Financial statements', 'Where the truth lives', 'Must read', 'must'],
    ['Other reports (HR, R&D)', 'Only if it matters here', 'Pick and choose', 'pick'],
    ['Corporate info, notice', 'Admin stuff', 'Skip', 'skip'],
];

const CheatSheet = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">The cheat sheet</span>
        <h3 className="ba-card-title">Read it, skim it, or skip it.</h3>
        <div className="ar-sheet">
            {SHEET.map(([name, role, tag, kind]) => (
                <div key={name} className="ar-sheet-row">
                    <span className="ar-sheet-name">{name}</span>
                    <span className="ar-sheet-role">{role}</span>
                    <span className={`ar-tag ${kind}`}>{tag}</span>
                </div>
            ))}
        </div>
        <p className="ba-note">Every report is laid out a little differently, but these sections show up almost everywhere.</p>
    </div>
);

/* ---------- MD&A zoom ---------- */
const ZOOM = [
    ['The economy', 'India and global growth, demand'],
    ['The industry', 'Trends, threats, competitors'],
    ['The company', 'Each division, year on year'],
    ['The outlook', 'Plans and guidance'],
];

const MdaZoom = () => (
    <div className="ba-card">
        <span className="ba-kicker">How MD&amp;A is built</span>
        <h3 className="ba-card-title">It zooms in, from the big picture to the company.</h3>
        <div className="ar-zoom">
            {ZOOM.map(([name, sub], i) => (
                <div key={name} className="ar-zoom-row" style={{ '--i': i }}>
                    <span>{name}</span>
                    <small>{sub}</small>
                </div>
            ))}
        </div>
    </div>
);

/* ---------- Standalone vs consolidated ---------- */
const PARENT = -1000;
const SUB = 700;
const cr = (v) => `${v < 0 ? '−' : '+'}₹${Math.abs(v).toLocaleString('en-IN')} Cr`;

const StandaloneVsConsolidated = () => (
    <div className="ba-card ba-soft">
        <span className="ba-kicker">Standalone vs consolidated</span>
        <h3 className="ba-card-title">Same company. Two very different stories.</h3>
        <div className="ar-sc">
            <div className="ar-sc-col">
                <span className="ar-sc-head">Standalone</span>
                <em>Just the parent company</em>
                <div className="ar-co"><span>ParentCo</span><strong className="neg">{cr(PARENT)}</strong></div>
                <span className="ar-sc-foot bad">Only half the story</span>
            </div>
            <div className="ar-sc-col">
                <span className="ar-sc-head">Consolidated</span>
                <em>Parent plus every subsidiary</em>
                <div className="ar-group">
                    <div className="ar-co"><span>ParentCo</span><strong className="neg">{cr(PARENT)}</strong></div>
                    <div className="ar-co"><span>SubCo</span><strong className="pos">{cr(SUB)}</strong></div>
                </div>
                <span className="ar-sc-foot">Group result: <strong>{cr(PARENT + SUB)}</strong></span>
            </div>
        </div>
        <p className="ba-note">Illustrative numbers. Default to consolidated for the full picture.</p>
    </div>
);

/* ---------- Article ---------- */
const AnnualReportArticle = () => (
    <>
        <Figure caption="The annual report"><AnnualReportBanner /></Figure>

        <p className="ba-lead">
            Every year, every listed company drops one big document: the <strong>annual report</strong>. Think of it
            as the company's official diary. It covers what happened, what went wrong and what's next, all in one PDF.
        </p>
        <p>
            It comes out after the financial year closes (31 March for most Indian companies) and sits in
            the <em>Investors</em> section of the company's website. Best part: the numbers are <strong>audited</strong>.
            An independent auditor signs off on them, so this is the most trustworthy source you'll get.
        </p>
        <p>
            News sites and screeners are handy, but they often repackage the numbers their own way. When in doubt,
            go to the source. The annual report is the source.
        </p>

        <h2><span className="ba-num">1.</span> What's inside (and what to actually read) <span className="ba-emoji" aria-hidden="true">📖</span></h2>
        <p>An annual report can run past 200 pages. Good news: you don't have to read all of it. Here's the cheat sheet:</p>
        <Figure caption="Annual report cheat sheet"><CheatSheet /></Figure>

        <h2><span className="ba-num">2.</span> The chairman's letter: a vibe check <span className="ba-emoji" aria-hidden="true">👀</span></h2>
        <p>
            This is management talking to you directly, so read it like you're judging a first date. Are they
            realistic? Do they own their mistakes, or is it all sunshine and record highs?
        </p>
        <p>
            A classic red flag is big promises with no history to back them. Imagine a company that has grown 4-5% a
            year for a decade, and the chairman casually projects 10% next year with no clear reason why. That's not
            ambition. That's delulu.
        </p>
        <Quote>Honest management talks about what went wrong. Delulu management only talks about what's next.</Quote>

        <h2><span className="ba-num">3.</span> MD&amp;A: the main character <span className="ba-emoji" aria-hidden="true">🎬</span></h2>
        <p>
            <strong>Management Discussion and Analysis</strong> is where the company explains its year in its own
            words. If you read only one section properly, make it this one. It usually zooms in like this:
        </p>
        <Figure caption="Structure of the MD&A section"><MdaZoom /></Figure>
        <p>
            <strong>Pro move:</strong> open a competitor's MD&amp;A side by side. If every company in the sector blames
            weak demand, it's the industry. If only yours does, that one's on the company.
        </p>
        <Quote>Read the peer's report too. Context is the cheat code.</Quote>

        <h2><span className="ba-num">4.</span> The big three: where the real numbers live <span className="ba-emoji" aria-hidden="true">📊</span></h2>
        <p>Every annual report carries three financial statements. Together, they're the company's full health report:</p>
        <ul className="ba-list">
            <li><strong>Profit and loss statement</strong>: did the company make money this year?</li>
            <li><strong>Balance sheet</strong>: what does it own, and what does it owe?</li>
            <li><strong>Cash flow statement</strong>: did real cash actually come in, or just profit on paper?</li>
        </ul>
        <p>
            Each line in these statements carries a small note number. That number points to a <strong>schedule</strong> further
            down, which breaks the figure into its parts. The statement is the headline. The schedule is the receipt.
        </p>
        <Quote>Profit is an opinion. Cash is a fact.</Quote>

        <h2><span className="ba-num">5.</span> Standalone vs consolidated: don't get played <span className="ba-emoji" aria-hidden="true">🎭</span></h2>
        <p>
            Most annual reports show the numbers twice. <strong>Standalone</strong> covers just the parent
            company. <strong>Consolidated</strong> adds in every subsidiary it owns. The gap can be massive:
        </p>
        <Figure caption="Standalone vs consolidated, illustrative"><StandaloneVsConsolidated /></Figure>
        <p>Default to consolidated. It shows the whole group, not just the slice that happens to look good (or bad) on its own.</p>

        <h2>TL;DR, screenshot this <span className="ba-emoji" aria-hidden="true">📸</span></h2>
        <ul className="ba-takeaways">
            <li><mark className="ba-mark">The annual report is the source. Everything else is gossip.</mark></li>
            <li>Skim the highlights, vibe-check the chairman, binge the MD&amp;A.</li>
            <li>P&amp;L, balance sheet and cash flow are non-negotiable.</li>
            <li>Notes and schedules are the receipts. Check them.</li>
            <li>Consolidated over standalone, every time.</li>
        </ul>

        <EnrollPromo photo="desk" subtitle="Next time, open the PDF before the news app." />

        <p className="ba-disclaimer">This article is for education only and is not investment advice.</p>
    </>
);

export default AnnualReportArticle;
