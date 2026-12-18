import { useEffect } from "react";

const OG_IMAGE = "/brand/datom-logo.jpeg";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

/**
 * Keeps document title, description, canonical, robots, Open Graph and
 * Twitter metadata in sync with the active route. URLs use the current
 * origin, never a guessed domain.
 */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    if (title) document.title = title;

    if (description) {
      setMeta("name", "description", description);
    }

    // Strip trailing slashes so /approach and /approach/ share one canonical.
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    const url = `${window.location.origin}${path}`;
    const image = `${window.location.origin}${OG_IMAGE}`;
    const pageTitle = title || document.title;

    setMeta("name", "robots", "index, follow");

    setMeta("property", "og:title", pageTitle);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", url);
    setMeta("property", "og:site_name", "Datom");
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", "Datom logo");
    if (description) setMeta("property", "og:description", description);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", pageTitle);
    setMeta("name", "twitter:image", image);
    if (description) setMeta("name", "twitter:description", description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }, [title, description]);
}
