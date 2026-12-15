import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');

test('public/_headers enforces a strict, same-origin content security policy', () => {
  const headers = read('public/_headers');

  // Scripts must never be inline or eval'd.
  assert.match(headers, /script-src 'self'/, 'script-src must be self-only');
  assert.doesNotMatch(headers, /script-src[^;]*'unsafe-inline'/i);
  assert.doesNotMatch(headers, /script-src[^;]*'unsafe-eval'/i);

  // Nothing may frame the site and the site may not frame anything.
  assert.match(headers, /frame-ancestors 'none'/, 'clickjacking protection is required');
  assert.match(
    headers,
    /frame-src https:\/\/challenges\.cloudflare\.com;/,
    'only the Turnstile frame may load',
  );
  assert.match(headers, /object-src 'none'/, 'plugins must be blocked');

  // Transport, sniffing and referrer hardening.
  assert.match(headers, /Strict-Transport-Security: max-age=31536000; includeSubDomains; preload/);
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/);
  assert.match(headers, /Cross-Origin-Opener-Policy: same-origin/);
  assert.match(headers, /Cross-Origin-Resource-Policy: same-origin/);
  assert.match(headers, /Permissions-Policy: [^\n]*camera=\(\)/);
  assert.match(headers, /Permissions-Policy: [^\n]*microphone=\(\)/);
  assert.match(headers, /Permissions-Policy: [^\n]*geolocation=\(\)/);

  // HTML must revalidate; hashed assets may be cached forever. Rules are
  // path-scoped because Pages concatenates every matching block, so a global
  // Cache-Control would conflict with the immutable asset rule.
  assert.doesNotMatch(
    headers,
    /^\/\*\n\s+Cache-Control:/m,
    'the global block must not set Cache-Control',
  );
  assert.match(
    headers,
    /^\/\n\s+Cache-Control: public, max-age=0, must-revalidate/m,
    'HTML responses must not be cached',
  );
  assert.match(
    headers,
    /^\/index\.html\n\s+Cache-Control: public, max-age=0, must-revalidate/m,
    'index.html must not be cached',
  );
  assert.match(
    headers,
    /^\/assets\/\*\n\s+Cache-Control: public, max-age=31536000, immutable/m,
    'hashed assets must be immutable',
  );
});

test('the built-in CSP meta policy never allows unsafe script execution', () => {
  const viteConfig = read('vite.config.js');

  const scriptSrc = viteConfig.match(/'script-src': \[([^\]]+)\]/)?.[1] ?? '';
  assert.match(scriptSrc, /"'self'"/, 'same-origin scripts must remain allowed');
  assert.doesNotMatch(scriptSrc, /unsafe-inline|unsafe-eval/);
  assert.doesNotMatch(
    scriptSrc.replace('https://challenges.cloudflare.com', ''),
    /https?:/,
    'only the Turnstile host may be allowed in script-src',
  );

  const headers = read('public/_headers');
  const headerScriptSrc = headers.match(/script-src ([^;]+);/)?.[1] ?? '';
  assert.match(headerScriptSrc, /'sha256-[^']+'/, 'JSON-LD sha256 hash must be present');
  assert.match(headerScriptSrc, /'sha384-[^']+'/, 'JSON-LD sha384 hash must be present');
  assert.match(viteConfig, /'frame-src': \['https:\/\/challenges\.cloudflare\.com'\]/);
  assert.match(viteConfig, /'object-src': \["'none'"\]/);
  assert.match(viteConfig, /onDev: 'skip'/, 'the CSP plugin must not break dev HMR');
});

test('third-party frames, videos and broken font integrity are not shipped', () => {
  const work = read('src/components/sections/Work.jsx');
  const engagement = read('src/components/sections/Engagement.jsx');
  const index = read('index.html');

  assert.doesNotMatch(work, /<iframe\b/i, 'project previews must not embed live third-party sites');
  assert.doesNotMatch(engagement, /\.r2\.dev/, 'remote reflection video must stay removed');
  assert.doesNotMatch(engagement, /<video\b/i, 'unused remote video elements must not return');
  assert.doesNotMatch(
    index,
    /integrity=/i,
    'remote stylesheet SRI is fragile and must stay removed',
  );
});

test('outbound links and user input are hardened', () => {
  const contact = read('src/components/sections/Contact.jsx');
  const footer = read('src/components/layout/Footer.jsx');

  assert.match(contact, /window\.open\(waUrl, '_blank', 'noopener,noreferrer'\)/);
  assert.match(contact, /maxLength=\{80\}/);
  assert.match(contact, /maxLength=\{600\}/);
  assert.doesNotMatch(contact, /window\.open\([^)]*\)\s*(?!.*noopener)/s);
  assert.match(footer, /rel="noopener noreferrer"/);
});

test('emergency contact metadata is present and well-formed', () => {
  const security = read('public/.well-known/security.txt');
  assert.match(security, /^Contact: mailto:/m);
  assert.match(security, /^Canonical: https:\/\//m);

  const manifest = JSON.parse(read('public/site.webmanifest'));
  assert.equal(manifest.lang, 'en');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
});
