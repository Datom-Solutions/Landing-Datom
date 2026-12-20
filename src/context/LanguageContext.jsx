import { useState, useCallback, useEffect } from "react";
import { translations } from "../data/translations";
import { LanguageContext } from "./languageContextDef";

export function LanguageProvider({ children, initialLang }) {
  // The language comes from the prerendered page (prop on the server, global
  // on the client) so hydration matches and no post-mount swap can shift layout.
  const [lang] = useState(() => {
    if (initialLang === "ar" || initialLang === "en") return initialLang;
    if (typeof window !== "undefined" && window.__DATOM_LANG__ === "ar") return "ar";
    return "en";
  });

  const isRTL = lang === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [dir, lang]);

  // Switching language loads the other prerendered document. The URL and the
  // saved preference change together, so no in-place reflow is needed.
  const setLang = useCallback((newLang) => {
    if (newLang !== "en" && newLang !== "ar") return;
    try {
      localStorage.setItem("datom-lang", newLang);
    } catch {
      // Storage unavailable
    }
    if (typeof window === "undefined") return;
    const current = window.location.pathname.replace(/\/+$/, "") || "/";
    const logical =
      current === "/ar"
        ? "/"
        : current.startsWith("/ar/")
          ? current.slice(3) || "/"
          : current;
    const page = logical === "/" ? "/" : `${logical}/`;
    const suffix = `${window.location.search}${window.location.hash}`;
    window.location.assign(`${newLang === "ar" ? `/ar${page}` : page}${suffix}`);
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "ar" : "en");
  }, [lang, setLang]);

  const t = useCallback(
    (key) => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[lang] || entry.en || key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, isRTL, dir, toggleLang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
