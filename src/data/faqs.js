// The FAQ questions and answers shown in the home-page FAQ section. Keep answers as plain text.
// cta: 'plans' adds a "Compare the plans →" button under that answer on the website.
import { SEBI_REG_NO } from './registration.js';

export const FAQS = [
    {
        question: "Are you really SEBI registered? How can I check?",
        answer: `Yes. I'm a SEBI Registered Research Analyst, Reg. No. ${SEBI_REG_NO}. You can verify this yourself in the list of registered Research Analysts on SEBI's website. Please do that before paying anyone for stock recommendations, me included.`
    },
    {
        question: "Will I definitely make money if I follow your recommendations?",
        answer: "No, and anyone who promises that isn't being honest with you. Markets carry risk, and some recommendations won't work out. What I promise is the reasoning behind every recommendation, a clear stop-loss and the risks stated upfront."
    },
    {
        question: "How is this different from the free tips on WhatsApp and Telegram?",
        answer: "Every recommendation comes with a \"why\": the business and chart logic, the entry, the stop-loss, the target and what could go wrong. And as a SEBI Registered RA, I'm accountable for the research I share."
    },
    {
        question: "I'm a beginner. Is this for me?",
        answer: "Yes. If you're starting out, begin with my free lessons on YouTube, Instagram and the free Telegram community. Move to the paid plans once you understand the basics of risk and stop-losses."
    },
    {
        question: "How much money do I need to start?",
        answer: "You can start equity investing with a small amount. F&O needs more capital and carries much higher risk, so only trade it with money you can afford to lose."
    },
    {
        question: "How will I receive your recommendations?",
        answer: "On private Telegram and WhatsApp groups. Each recommendation includes its rationale, entry, stop-loss, target and key risks, and you get updates until the position is closed."
    },
    {
        question: "Do you use AI to pick stocks?",
        answer: "Yes, as a starting point. AI helps me scan the market quickly and shortlist stocks that look interesting. That's where its job ends. Every stock on that shortlist then goes through my own research: I study the business, read the financials and annual reports, check the valuation and the chart, and look hard at what could go wrong. Many ideas get dropped at this stage. Only the ones I'm fully convinced about, after doing the work myself, become recommendations, with the entry, stop-loss and target set by me. Think of AI as a fast assistant that finds candidates. The final decision, and the responsibility for it, is always mine."
    },
    {
        question: "How many recommendations will I get?",
        answer: "There's no fixed number. I share a recommendation only when the research supports it. Forcing ideas just to fill a quota is how bad trades happen."
    },
    {
        question: "Do you cover intraday, F&O and long-term investing?",
        answer: "Equities, swing, BTST, F&O and long-term investing are all covered, depending on your plan.",
        cta: "plans"
    },
    {
        question: "What happens when a recommendation goes wrong?",
        answer: "It exits at the stop-loss that was shared upfront. Every month, members get a review of all recommendations: what worked, what didn't, and why."
    },
    {
        question: "Can you look at my portfolio and tell me what to do?",
        answer: "No. Advice tailored to your personal portfolio falls under SEBI's Investment Adviser registration, not a Research Analyst's. My research is the same for every member of a plan."
    },
];
