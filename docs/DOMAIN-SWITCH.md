# Domain switch and launch-day indexing

This site is intentionally `noindex, nofollow` on `https://datom-solutions.pages.dev`
until the custom domain is attached. Do not change the robots value to `index`
before launch. The single source of truth is `src/config/site.config.mjs`:

- `SITE_URL` — canonical, OG/Twitter URLs, JSON-LD URL, sitemap, and robots.txt sitemap line.
- `ROBOTS_META` — default `noindex, nofollow`.

The build prints a loud warning while `ROBOTS_META` contains `noindex`.

## Pre-flight

1. Attach the custom domain in Cloudflare Pages (Pages → Custom domains) and confirm
   DNS/SSL are active. Keep the `pages.dev` project alive as a fallback.
2. Confirm the production branch and that the latest build is deployed.
3. Decide whether `pages.dev` should 301 to the new domain. The audit asks for a
   permanent redirect; use the `_redirects` step below.

## 1. Point the site at the new domain

Edit `src/config/site.config.mjs`:

```js
export const SITE_URL = 'https://YOUR-DOMAIN.com';
```

Remove the trailing slash. Or set the `SITE_URL` environment variable during the
build if your pipeline prefers that. Rebuild:

```bash
npm run build
```

This regenerates `index.html`, `public/_headers`, `public/robots.txt`, and
`public/sitemap.xml` from `SITE_URL`.

## 2. Turn indexing back on

In `src/config/site.config.mjs`, set:

```js
export const ROBOTS_META = 'index, follow, max-image-preview:large, max-snippet:-1';
```

The build warning should disappear. Rebuild and redeploy.

## 3. Flip robots.txt to allow crawling

Edit `src/config/robots.template.txt` and replace the noindex block:

```txt
User-agent: *
Allow: /
```

Remove or update the “NOINDEX STATE” comment. Rebuild so `public/robots.txt`
regenerates. Keep the `Sitemap:` line pointing at the new domain.

## 4. Remove preview/noindex headers from production

The build injects `X-Robots-Tag: noindex, nofollow` into `public/_headers` only
when `SITE_ENV=preview`. Confirm the production `_headers` does **not** contain
that header. If it does, remove the preview header generation or build with the
correct production environment.

Cloudflare Pages `_headers` cannot match hostnames, so previews are marked at build
time rather than with a host wildcard. Keep that behavior.

## 5. Add the pages.dev → new-domain 301

Edit `public/_redirects` (the source template is edited here directly; the build
copies it) and replace the comment with a permanent redirect, for example:

```txt
https://datom-solutions.pages.dev/* https://YOUR-DOMAIN.com/:splat 301
```

Use the exact final domain and path capture. Rebuild/redeploy and test:

```bash
curl -sI https://datom-solutions.pages.dev/
# expect HTTP/2 301 and the new Location
```

If the new domain should remain available instead of redirecting, omit this step
and document that choice.

## 6. Submit the sitemap

After the new domain is live and indexing is on:

1. Google Search Console → Sitemaps → submit `https://YOUR-DOMAIN.com/sitemap.xml`.
2. Bing Webmaster Tools → Sitemaps → submit the same URL.
3. Verify the sitemap XML uses the new domain and lists every real page
   (`/`, `/privacy.html`, `/terms.html`) with a current `lastmod`.
4. Use URL Inspection / Rich Results Test to confirm the canonical, OG image, and
   JSON-LD are read correctly.

## 7. Verify the live launch

```bash
curl -s https://YOUR-DOMAIN.com/ | grep -E '<title>|name="robots"|canonical|og:url'
curl -sI https://YOUR-DOMAIN.com/ | grep -iE 'x-robots-tag|strict-transport|x-frame|content-security|referrer'
curl -s https://YOUR-DOMAIN.com/robots.txt
curl -s https://YOUR-DOMAIN.com/sitemap.xml | head
curl -sI https://YOUR-DOMAIN.com/does-not-exist
```

Expected: `robots` is `index, follow,...`; canonical/OG/JSON-LD use the new domain;
`robots.txt` allows `/`; the sitemap uses the new domain; unknown paths return
404 (not the app shell with 200); security headers are present; the contact form
still works.

## 8. Rollback

If the launch has a problem: set `SITE_URL` back to
`https://datom-solutions.pages.dev`, set `ROBOTS_META` back to
`noindex, nofollow`, flip `robots.txt` back to `Disallow: /`, remove or disable
the 301, rebuild, and redeploy. The pages.dev deployment remains the fallback.

## Manual actions you own

- Attach/verify the custom domain and SSL in Cloudflare.
- Verify the domain in Google Search Console and Bing Webmaster Tools.
- Submit the sitemap in both tools.
- If enabling the optional email form: create the Cloudflare Pages Function
  secrets (`TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
  optional `CONTACT_FROM_EMAIL`) and the frontend `VITE_TURNSTILE_SITE_KEY`.
  Documented in the contact form comments; do not enable without these keys.
