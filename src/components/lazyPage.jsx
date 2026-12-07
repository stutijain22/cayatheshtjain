import React from 'react';

// Loads a page's code only when it is needed, so the first visit downloads less.
// Unlike plain React.lazy, a page whose code is already loaded renders at once (no blank flash):
// main.jsx loads the current page before showing it, and the rest load quietly in the background.
export default function lazyPage(loader) {
    let Component = null;
    let promise = null;
    const load = () => {
        if (!promise) promise = loader().then((m) => { Component = m.default; return m; });
        return promise;
    };
    const Lazy = React.lazy(load);
    const Page = (props) => (Component ? <Component {...props} /> : <Lazy {...props} />);
    Page.preload = load;
    return Page;
}
