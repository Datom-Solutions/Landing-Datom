// Single source of truth for deployment URLs and public identity.
// Change SITE_URL (or set the SITE_URL env var) to move to a custom domain;
// `npm run build` regenerates index.html, _headers, robots.txt and sitemap.xml.
const rawSiteUrl = globalThis.process?.env?.SITE_URL || 'https://datom-solutions.pages.dev';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_HOST = new URL(SITE_URL).host;

export const SITE_NAME = 'Datom Solutions';
export const SITE_SHORT_NAME = 'Datom';
export const ROBOTS_META = 'index, follow, max-image-preview:large, max-snippet:-1';

const runtimeEnv = globalThis.process?.env ?? {};
export const CONTACT_EMAIL =
  runtimeEnv.VITE_CONTACT_EMAIL || runtimeEnv.CONTACT_EMAIL || 'datom.solutions@gmail.com';
export const WHATSAPP_NUMBER =
  runtimeEnv.VITE_WHATSAPP_NUMBER || runtimeEnv.WHATSAPP_NUMBER || '+20 10 1656 7186';
export const WHATSAPP_RAW = WHATSAPP_NUMBER.replace(/\D/g, '');

export const SOCIAL_PROFILES = [
  'https://www.linkedin.com/company/datom01',
  'https://www.instagram.com/datom01',
  'https://www.facebook.com/datom01/',
];
