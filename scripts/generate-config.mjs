import { createHash, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import {
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_URL,
  ROBOTS_META,
  CONTACT_EMAIL,
} from '../src/config/site.config.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const write = (path, value) => writeFileSync(new URL(path, root), value);
const replaceAll = (value, pairs) =>
  pairs.reduce((result, [from, to]) => result.split(from).join(to), value);

const criticalCss = read('src/config/critical.css');

// Cryptographic nonce for the inline critical <style> block, so CSP can
// allow it without 'unsafe-inline' (which vite-plugin-csp invalidates by
// adding a hash to style-src). Same nonce goes into _headers.
const criticalNonce = randomBytes(16).toString('base64');

let html = read('src/config/index.template.html');
html = replaceAll(html, [
  ['__SITE_URL__', SITE_URL],
  ['__ROBOTS_META__', ROBOTS_META],
  ['__CONTACT_EMAIL__', CONTACT_EMAIL],
  ['__CRITICAL_CSS__', criticalCss],
  ['__CRITICAL_NONCE__', criticalNonce],
]);

if (/noindex/i.test(ROBOTS_META)) {
  console.error('\n============================================================');
  console.error(' NOINDEX WARNING');
  console.error(' This build is marked noindex, nofollow on purpose.');
  console.error(' robots.txt allows crawling so bots can read the noindex meta.');
  console.error(' At launch change ONLY ROBOTS_META in src/config/site.config.mjs and rebuild.');
  console.error('============================================================\n');
}

const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
if (!jsonLd) throw new Error('JSON-LD block is missing from index template');

const sha256 = createHash('sha256').update(jsonLd).digest('base64');
const sha384 = createHash('sha384').update(jsonLd).digest('base64');

// Early hero reveal boot script (runs before the bundle so the hero is
// not blank while JS loads); its hash goes into the _headers CSP.
const revealBoot = html.match(/<script data-reveal-boot>([\s\S]*?)<\/script>/)?.[1];
if (!revealBoot) throw new Error('Reveal boot script is missing from index template');
const revealSha256 = createHash('sha256').update(revealBoot).digest('base64');

// CSS boot script (flips deferred stylesheet to media="all"); hash goes into
// _headers CSP so the inline script is allowed.
const cssBoot = html.match(/<script data-css-boot>([\s\S]*?)<\/script>/)?.[1];
if (!cssBoot) throw new Error('CSS boot script is missing from index template');
const cssBootSha256 = createHash('sha256').update(cssBoot).digest('base64');

JSON.parse(jsonLd);

write('index.html', html);

// Keep static legal pages aligned with site config (canonical + robots).
for (const name of ['public/privacy.html', 'public/terms.html']) {
  let page = read(name);
  page = page.replace(
    /<link rel="canonical" href="[^"]+" \/>/,
    `<link rel="canonical" href="${SITE_URL}/${name.replace('public/', '')}" />`,
  );
  page = page.replace(
    /<meta name="robots" content="[^"]+" \/>/,
    `<meta name="robots" content="${ROBOTS_META}" />`,
  );
  write(name, page);
}

// Preview deployments must not be indexed. Auto-detect Cloudflare Pages previews
// (CF_PAGES=1 and branch != production branch) so no dashboard var is needed.
// Production (main) never gets X-Robots-Tag from this rule.
const env = globalThis.process?.env ?? {};
const cfPages = env.CF_PAGES === '1' || env.CF_PAGES === '1';
const cfBranch = env.CF_PAGES_BRANCH || '';
const productionBranch = env.CF_PRODUCTION_BRANCH || env.CF_PAGES_PRODUCTION_BRANCH || 'main';
const isPreviewBuild =
  env.SITE_ENV === 'preview' || (env.CF_PAGES && cfBranch && cfBranch !== productionBranch);
const previewRobotsHeader = isPreviewBuild ? '  X-Robots-Tag: noindex, nofollow\n' : '';

write(
  'public/_headers',
  replaceAll(read('src/config/headers.template'), [
    ['# __PREVIEW_ROBOTS_HEADER__\n', previewRobotsHeader],
    ['__JSONLD_SHA256__', sha256],
    ['__JSONLD_SHA384__', sha384],
    ['__REVEAL_SHA256__', revealSha256],
    ['__CSS_BOOT_SHA256__', cssBootSha256],
    ['__CRITICAL_NONCE__', criticalNonce],
  ]),
);

write(
  'public/robots.txt',
  replaceAll(read('src/config/robots.template.txt'), [['__SITE_URL__', SITE_URL]]),
);

const lastMod = globalThis.process?.env?.SITE_LASTMOD || new Date().toISOString().slice(0, 10);
write(
  'public/sitemap.xml',
  replaceAll(read('src/config/sitemap.template.xml'), [
    ['__SITE_URL__', SITE_URL],
    ['__LAST_MOD__', lastMod],
  ]),
);

const securityExpires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString();
write(
  'public/.well-known/security.txt',
  replaceAll(read('src/config/security.template.txt'), [
    ['__CONTACT_EMAIL__', CONTACT_EMAIL],
    ['__SECURITY_EXPIRES__', securityExpires],
    ['__SITE_URL__', SITE_URL],
  ]),
);

console.log(`Generated site metadata for ${SITE_NAME} (${SITE_SHORT_NAME}) at ${SITE_URL}`);
