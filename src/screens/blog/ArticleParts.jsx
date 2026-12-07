import React from 'react';

// Building blocks shared by all on-site blog articles.

export const Risk = ({ level }) => (
    <span className="ba-risk" aria-label={`Risk ${level} of 4`}>
        {[1, 2, 3, 4].map((i) => <i key={i} className={i <= level ? 'on' : ''} />)}
    </span>
);

export const Figure = ({ caption, children, className = '' }) => (
    <figure className={`ba-figure ${className}`}>
        {children}
        {caption && <figcaption>{caption}</figcaption>}
    </figure>
);

export const Quote = ({ children }) => <blockquote className="ba-quote">{children}</blockquote>;
