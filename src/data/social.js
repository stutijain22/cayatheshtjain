// CA Yathesht Jain's own profiles: paste the full link to each profile (leave '' if there is none).
// They power the footer icons and tell Google and AI assistants that these profiles and this
// website belong to the same person (schema.org "sameAs"), which helps him be recognised and cited.
//
// Example: youtube: 'https://www.youtube.com/@yourchannel'

export const SOCIAL_PROFILES = {
    youtube: '',
    instagram: '',
    x: '',
    linkedin: '',
    telegram: '',
};

export const SOCIAL_LABELS = {
    youtube: 'YouTube',
    instagram: 'Instagram',
    x: 'X (Twitter)',
    linkedin: 'LinkedIn',
    telegram: 'Telegram',
};

/** Profile links that have been filled in, as [key, url] pairs. */
export const socialLinks = () => Object.entries(SOCIAL_PROFILES).filter(([, url]) => /^https:\/\/\S+$/.test(url));
