import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, SITE_URL, SITE_NAME } from '../seo/seo';

// Keeps <head> (title, description, canonical, share tags, structured data) in step with the page
// while people move around the site. The build step writes the same tags into each page's HTML file.

const setMeta = (attr, key, content) => {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
};

const SeoManager = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const seo = getSeo(pathname);
        const url = SITE_URL + (seo.path === '/' ? '/' : seo.path);
        const image = SITE_URL + seo.image;

        document.title = seo.title;
        setMeta('name', 'description', seo.description);
        setMeta('name', 'robots', seo.index ? 'index, follow, max-image-preview:large' : 'noindex, follow');
        setMeta('property', 'og:site_name', SITE_NAME);
        setMeta('property', 'og:type', seo.type);
        setMeta('property', 'og:title', seo.title);
        setMeta('property', 'og:description', seo.description);
        setMeta('property', 'og:url', url);
        setMeta('property', 'og:image', image);
        setMeta('name', 'twitter:card', 'summary_large_image');
        setMeta('name', 'twitter:title', seo.title);
        setMeta('name', 'twitter:description', seo.description);
        setMeta('name', 'twitter:image', image);

        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = url;

        let ld = document.getElementById('seo-jsonld');
        if (seo.jsonLd.length) {
            if (!ld) {
                ld = document.createElement('script');
                ld.type = 'application/ld+json';
                ld.id = 'seo-jsonld';
                document.head.appendChild(ld);
            }
            ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.jsonLd });
        } else if (ld) {
            ld.remove();
        }
    }, [pathname]);

    return null;
};

export default SeoManager;
