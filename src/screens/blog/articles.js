// Full on-site article bodies, keyed by the post `id` in src/data/blogPosts.js.
// A post listed here opens at /blog/<id>; a post with a `url` instead opens that link.
import AssetClassesArticle from './AssetClassesArticle';
import FundamentalAnalysisArticle from './FundamentalAnalysisArticle';
import AnnualReportArticle from './AnnualReportArticle';
import PositionSizingArticle from './PositionSizingArticle';
import MutualFundsArticle from './MutualFundsArticle';
import TechnicalAnalysisArticle from './TechnicalAnalysisArticle';
import { AnnualReportArt, AssetClassesArt, FundamentalArt, MutualFundsArt, PositionSizingArt, TechnicalArt } from './HeaderArt';

export const ARTICLES = {
    'where-should-your-money-live': AssetClassesArticle,
    'fundamental-analysis-wealth-creators-vs-destroyers': FundamentalAnalysisArticle,
    'how-to-read-an-annual-report': AnnualReportArticle,
    'position-sizing-the-boring-skill': PositionSizingArticle,
    'mutual-funds-101': MutualFundsArticle,
    'technical-analysis-decoded': TechnicalAnalysisArticle,
};

// Optional line art shown on the right of each article's header.
export const HEADER_ART = {
    'where-should-your-money-live': AssetClassesArt,
    'fundamental-analysis-wealth-creators-vs-destroyers': FundamentalArt,
    'how-to-read-an-annual-report': AnnualReportArt,
    'position-sizing-the-boring-skill': PositionSizingArt,
    'mutual-funds-101': MutualFundsArt,
    'technical-analysis-decoded': TechnicalArt,
};
