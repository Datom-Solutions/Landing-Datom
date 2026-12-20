import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";

const rootElement = document.getElementById("root");
const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
const pathLang = pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
const initialLang =
  pathLang === "ar"
    ? "ar"
    : window.__DATOM_LANG__ || (document.documentElement.lang === "ar" ? "ar" : "en");
const initialPath =
  initialLang === "ar" && (pathname === "/ar" || pathname.startsWith("/ar/"))
    ? pathname.slice(3) || "/"
    : pathname;

const app = (
  <StrictMode>
    <App initialPath={initialPath} initialLang={initialLang} />
  </StrictMode>
);

// Production prerendered routes have children to hydrate. Vite's dev shell is
// intentionally empty, so it must use a normal client render instead.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
