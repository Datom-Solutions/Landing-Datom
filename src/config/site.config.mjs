// Single source of truth for deployment URLs and public identity.
// Change SITE_URL (or set the SITE_URL env var) to move to a custom domain;
// `npm run build` regenerates index.html, _headers, robots.txt and sitemap.xml.
const rawSiteUrl = globalThis.process?.env?.SITE_URL || 'https://datom-solutions.pages.dev';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_HOST = new URL(SITE_URL).host;

export const SITE_NAME = 'Datom Solutions';
export const SITE_SHORT_NAME = 'Datom';
export const CONTACT_EMAIL = 'datom.solutions@gmail.com';

export const SOCIAL_PROFILES = [
  'https://www.linkedin.com/company/datom01',
  'https://www.instagram.com/datom01',
  'https://www.facebook.com/datom01/',
];
