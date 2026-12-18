const ROUTES = [
  "/",
  "/approach",
  "/capabilities",
  "/work",
  "/process",
  "/start-project",
  "/privacy-policy",
  "/terms-and-conditions",
];

// Kept in sync with src/data/translations.js
const CONTACT = {
  email: "datom.solutions@gmail.com",
  whatsapp: "+20 10 1656 7186",
};

const text = (body, type) =>
  new Response(body, {
    headers: { "Content-Type": type, "Cache-Control": "public, max-age=3600" },
  });

const sitemap = (origin) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (route) =>
    `  <url>\n    <loc>${origin}${route}</loc>\n    <changefreq>${route === "/" ? "weekly" : "monthly"}</changefreq>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>`
).join("\n")}
</urlset>
`;

const robots = (origin) => `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

const llms = (origin) => `# Datom

> Datom is a software engineering company based in Alexandria, Egypt. It designs and builds websites, web applications, business systems (ERP, CRM, HRM), e-commerce, SaaS products, mobile applications, dashboards, workflow automation and AI-assisted solutions.

## Pages
- [Home](${origin}/): Datom's overview, services, process, selected work and contact.
- [Approach](${origin}/approach): how Datom understands a business, defines a solution and engineers it.
- [Capabilities](${origin}/capabilities): the services Datom provides.
- [Work](${origin}/work): systems Datom has shipped.
- [Process](${origin}/process): the delivery lifecycle from discovery to support.
- [Start a project](${origin}/start-project): project inquiry form.
- [Privacy Policy](${origin}/privacy-policy): how personal data is handled.
- [Terms & Conditions](${origin}/terms-and-conditions): general working terms.

## Contact
- Email: ${CONTACT.email}
- WhatsApp: ${CONTACT.whatsapp}
- Location: Alexandria, Egypt
`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = url.origin;

    if (url.pathname === "/sitemap.xml") {
      return text(sitemap(origin), "application/xml; charset=utf-8");
    }
    if (url.pathname === "/robots.txt") {
      return text(robots(origin), "text/plain; charset=utf-8");
    }
    if (url.pathname === "/llms.txt") {
      return text(llms(origin), "text/plain; charset=utf-8");
    }

    // Drop conditional headers so a stale edge cache entry revalidates to a full 200 and gets replaced.
    // shortcut: loses 304 responses for assets; revisit if bandwidth matters.
    const headers = new Headers(request.headers);
    headers.delete('If-None-Match');
    headers.delete('If-Modified-Since');

    const response = await env.ASSETS.fetch(new Request(request, { headers }));
    const responseHeaders = new Headers(response.headers);

    const cacheControl = responseHeaders.get('Cache-Control') || '';
    const maxAge = cacheControl.match(/(?:^|,)\s*max-age=(\d+)/i);
    if (maxAge && !responseHeaders.has('Expires')) {
      responseHeaders.set('Expires', new Date(Date.now() + Number(maxAge[1]) * 1000).toUTCString());
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  },
};
