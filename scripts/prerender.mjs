/**
 * Prerender step (runs as part of `npm run build`, after `vite build`).
 *
 * Renders the React app to static markup with `renderToStaticMarkup`
 * via Vite's SSR loader and injects it into the built
 * `dist/index.html` inside `#root`, so the raw HTML contains the full
 * page (hero, services, process, offer, work, contact — one `<h1>`,
 * logical heading hierarchy) for non-JS crawlers, link scrapers and
 * no-JS visitors. On load, React's `createRoot` replaces the static
 * markup with the interactive app; CSS `[data-reveal]` rules are
 * scoped to `@media (scripting: enabled)` so the prerendered page is
 * fully readable with JavaScript disabled.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const root = new URL('../', import.meta.url);
const distIndex = new URL('dist/index.html', root);

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const markup = renderToStaticMarkup(React.createElement(App));
  const words = markup
    .replace(/<[^>]*>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  const html = readFileSync(distIndex, 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) {
    throw new Error('dist/index.html does not contain the empty #root placeholder');
  }

  // Critical CSS is inlined; load the full stylesheet after first paint.
  // The tiny hashed CSS boot script (CSP-allowed) flips media to "all".
  const deferred = html.replace(
    /<link rel="stylesheet" crossorigin href="([^"]+)">/,
    (_, href) =>
      `<link rel="preload" as="style" crossorigin href="${href}">\n` +
      `    <link rel="stylesheet" crossorigin href="${href}" media="print" data-defer-css>\n` +
      `    <noscript><link rel="stylesheet" crossorigin href="${href}"></noscript>`,
  );
  const prerendered = deferred.replace(placeholder, `<div id="root">\n${markup}\n</div>`);
  
  // Defer GSAP vendor modulepreload — GSAP animations run in useEffect
  // after first paint, so downloading it early competes for slow-4G
  // bandwidth with CSS and the main bundle. It will still be fetched
  // when the main bundle imports it, just slightly later.
  const deferGsap = prerendered.replace(
    /<link rel="modulepreload"[^>]*gsap-vendor[^>]*>\n?/,
    '',
  );
  writeFileSync(distIndex, deferGsap);
  console.log(
    `Prerendered homepage into dist/index.html (${markup.length} bytes, ~${words} words)`,
  );
} finally {
  await server.close();
}
