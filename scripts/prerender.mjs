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

const template = fs.readFileSync(templatePath, "utf8");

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

  for (const route of routes) {
    const { html, meta } = render(route);
    const pathForMeta = route === "/" ? "/" : route;
    const title = meta.title || "Datom — Technology Partner for Custom Software & Digital Systems";
    const description =
      meta.description ||
      "Datom engineers custom software, web platforms, AI automation and business systems.";

    const headExtras = [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}">`,
      `<meta name="robots" content="index, follow">`,
      `<link rel="canonical" href="${pathForMeta}">`,
      `<meta property="og:title" content="${escapeHtml(title)}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:url" content="${pathForMeta}">`,
      `<meta property="og:site_name" content="Datom">`,
      `<meta property="og:image" content="/brand/datom-logo.jpeg">`,
      `<meta property="og:image:alt" content="Datom logo">`,
      `<meta property="og:description" content="${escapeHtml(description)}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${escapeHtml(title)}">`,
      `<meta name="twitter:image" content="/brand/datom-logo.jpeg">`,
      `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    ].join("\n    ");

    // Replace the template's generic title/description with route-specific ones.
    let page = template.replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(title)}</title>`
    );
    page = page.replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(description)}" />`
    );
    page = page.replace(
      "</head>",
      `    ${headExtras}\n  </head>`
    );
    page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const target =
      route === "/"
        ? templatePath
        : path.join(clientDir, route.slice(1), "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, page);
    console.log(`prerendered ${route} -> ${path.relative(ROOT, target)}`);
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
