/* eslint-disable react-refresh/only-export-components -- build-time only, never hot-reloaded */
// Used only at build time by scripts/prerender.mjs: turns a page into plain HTML so search engines can
// read the full text without running JavaScript. The browser still loads the normal app on top of it.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes, preloadAllPages } from './App.jsx';
import { ToastProvider } from './components/ToastContext';

export function render(url) {
    return renderToString(
        <ToastProvider>
            <StaticRouter location={url}>
                <AppRoutes />
            </StaticRouter>
        </ToastProvider>,
    );
}

export { preloadAllPages };
export { blogPosts } from './data/blogPosts';
export { SEBI_REG_NO, SEBI_REG_CONFIRMED } from './data/registration';
export { getSeo, headTags, seoRoutes, SITE_URL } from './seo/seo';
