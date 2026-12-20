import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const ROOT = process.cwd();
const clientDir = path.join(ROOT, "dist/client");
const templatePath = path.join(clientDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("No client build found. Run vite build first.");
  process.exit(1);
}

const rawTemplate = fs.readFileSync(templatePath, "utf8");
const assetsDir = path.join(clientDir, "assets");
const cssMode = process.env.CSS_MODE || "linked"; // "linked" | "hybrid" | "inline"

const mainCss = rawTemplate.match(
  /(<link rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>)/
);
const mainCssHref = mainCss?.[2] || "";
const mainCssDiskPath = mainCssHref
  ? path.join(clientDir, mainCssHref.replace(/^\//, ""))
  : "";

// Route-specific CSS is otherwise injected by the lazy JS chunk, which would
// reflow prerendered text and delay LCP. Link it in the static head instead.
const ROUTE_CSS = {
  "/approach": "Approach",
  "/capabilities": "Capabilities",
  "/work": "Work",
  "/process": "Process",
  "/start-project": "StartProject",
  "/privacy-policy": "PrivacyPolicy",
  "/terms-and-conditions": "TermsAndConditions",
};

function routeStyles(route) {
  const name = ROUTE_CSS[route];
  if (!name || !fs.existsSync(assetsDir)) return "";
  return fs
    .readdirSync(assetsDir)
    .filter((file) => new RegExp(`^${name}-.*\\.css$`).test(file))
    .map((file) => `    <link rel="stylesheet" href="/assets/${file}">`)
    .join("\n");
}

function getInlineCss() {
  if (cssMode === "inline" && mainCssDiskPath && fs.existsSync(mainCssDiskPath)) {
    return `<style>${fs.readFileSync(mainCssDiskPath, "utf8")}</style>`;
  }
  if (cssMode === "hybrid") {
    const smallPath = path.join(ROOT, "scripts/critical-small.css");
    if (fs.existsSync(smallPath)) {
      return `<style>${fs.readFileSync(smallPath, "utf8")}</style>`;
    }
  }
  return "";
}

const template =
  mainCss && cssMode === "inline"
    ? rawTemplate.replace(mainCss[1], "")
    : mainCss && cssMode === "hybrid"
      ? rawTemplate.replace(
          mainCss[1],
          `<link rel="preload" as="style" href="${mainCssHref}" onload="this.onload=null;this.rel='stylesheet'">\n    <noscript><link rel="stylesheet" href="${mainCssHref}"></noscript>`
        )
      : rawTemplate;

const vite = await createServer({
  configFile: false,
  root: ROOT,
  plugins: [react()],
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "warn",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

  const routes = [
    "/",
    "/approach",
    "/capabilities",
    "/work",
    "/process",
    "/start-project",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const inlineCssTag = getInlineCss();

  for (const lang of ["en", "ar"]) {
    const prefix = lang === "ar" ? "/ar" : "";
    const canonical = (route) => `${prefix}${route === "/" ? "/" : `${route}/`}`;

    for (const route of routes) {
      const { html, meta } = render(route, lang);
      const title =
        meta.title ||
        (lang === "ar" ? "داتوم" : "Datom — Technology Partner");
      const description =
        meta.description ||
        (lang === "ar"
          ? "برمجيات مخصصة وأنظمة رقمية."
          : "Custom software and digital systems.");
      const url = canonical(route);

      const headExtras = [
        `<meta name="robots" content="index, follow">`,
        `<link rel="canonical" href="${url}">`,
        `<link rel="alternate" hreflang="en" href="${lang === "en" ? url : route === "/" ? "/" : `${route}/`}">`,
        `<link rel="alternate" hreflang="ar" href="${lang === "ar" ? url : `/ar${route === "/" ? "/" : `${route}/`}`}">`,
        `<link rel="alternate" hreflang="x-default" href="${route === "/" ? "/" : `${route}/`}">`,
        `<meta property="og:title" content="${escapeHtml(title)}">`,
        `<meta property="og:type" content="website">`,
        `<meta property="og:url" content="${url}">`,
        `<meta property="og:site_name" content="Datom">`,
        `<meta property="og:image" content="/brand/datom-logo.jpeg">`,
        `<meta property="og:image:alt" content="Datom logo">`,
        `<meta property="og:description" content="${escapeHtml(description)}">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<meta name="twitter:title" content="${escapeHtml(title)}">`,
        `<meta name="twitter:image" content="/brand/datom-logo.jpeg">`,
        `<meta name="twitter:description" content="${escapeHtml(description)}">`,
      ].join("\n    ");

      let page = template.replace(
        /<title>[\s\S]*?<\/title>/,
        `<title>${escapeHtml(title)}</title>`
      );
      page = page.replace(
        /<meta\s+name="description"[\s\S]*?\/>/,
        `<meta name="description" content="${escapeHtml(description)}" />`
      );

      // Keep the client render starting in the prerendered language so
      // hydration never swaps the whole document afterwards.
      const langScript = `<script>window.__DATOM_LANG__=${JSON.stringify(lang)};</script>`;
      const redirectScript =
        lang === "en"
          ? `<script>(function(){try{if(localStorage.getItem('datom-lang')==='ar'){var p=location.pathname.replace(/\\/+$/,'')||'/';location.replace('/ar'+(p==='/'?'/':p+'/'));}}catch(e){}})();</script>`
          : "";

      // Preload the actual LCP image with matching imagesrcset/imagesizes so
      // it starts at TTFB and downloads exactly once across all DPRs.
      const routePreload =
        route === "/work"
          ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="/work/standard-catering-600.webp 600w, /work/standard-catering.webp 900w" imagesizes="100vw">`
          : route === "/"
            ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" href="/brand/hero-bg.webp">`
            : "";

      const headInject = [redirectScript, langScript, routePreload, inlineCssTag]
        .filter(Boolean)
        .join("\n    ");

      page = page.replace("<head>", `<head>\n    ${headInject}`);
      const styleExtras = routeStyles(route);
      page = page.replace(
        "</head>",
        `    ${headExtras}${styleExtras ? `\n${styleExtras}` : ""}\n  </head>`
      );
      page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

      if (lang === "ar") {
        page = page.replace('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">');
      }

      const base = lang === "ar" ? path.join(clientDir, "ar") : clientDir;
      const target =
        route === "/"
          ? path.join(base, "index.html")
          : path.join(base, route.slice(1), "index.html");
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, page);
      console.log(`prerendered (${cssMode}) ${lang} ${route} -> ${path.relative(ROOT, target)}`);
    }
  }
} finally {
  await vite.close();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
