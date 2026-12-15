import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { SITE_NAME, SITE_SHORT_NAME, SITE_URL } from '../src/config/site.config.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const write = (path, value) => writeFileSync(new URL(path, root), value);
const replaceAll = (value, pairs) =>
  pairs.reduce((result, [from, to]) => result.split(from).join(to), value);

let html = read('src/config/index.template.html');
html = replaceAll(html, [['__SITE_URL__', SITE_URL]]);

if (globalThis.process?.env?.SITE_ENV === 'preview') {
  html = html.replace(
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
    '<meta name="robots" content="noindex, nofollow" />',
  );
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

JSON.parse(jsonLd);

write('index.html', html);

const previewRobotsHeader =
  globalThis.process?.env?.SITE_ENV === 'preview' ? '  X-Robots-Tag: noindex, nofollow\n' : '';

write(
  'public/_headers',
  replaceAll(read('src/config/headers.template'), [
    ['# __PREVIEW_ROBOTS_HEADER__\n', previewRobotsHeader],
    ['__JSONLD_SHA256__', sha256],
    ['__JSONLD_SHA384__', sha384],
    ['__REVEAL_SHA256__', revealSha256],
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

console.log(`Generated site metadata for ${SITE_NAME} (${SITE_SHORT_NAME}) at ${SITE_URL}`);
