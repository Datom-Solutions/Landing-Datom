import { useState, useEffect, useCallback } from "react";
import { translations } from "../data/translations";
import { LanguageContext } from "./languageContextDef";

export function LanguageProvider({ children }) {
  // Always start as English so prerendered markup hydrates without a mismatch.
  // A stored Arabic preference is applied immediately after mount.
  const [lang, setLangState] = useState("en");

  const isRTL = lang === "ar";
  const dir = isRTL ? "rtl" : "ltr";

  useEffect(() => {
    try {
      const saved = localStorage.getItem("datom-lang");
      if (saved === "ar" || saved === "en") {
        queueMicrotask(() => setLangState(saved));
      } else {
        localStorage.setItem("datom-lang", "en");
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("datom-lang", lang);
    } catch {
      // Ignore storage write issues
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
  }, [lang, isRTL]);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const setLang = useCallback((newLang) => {
    if (newLang === "en" || newLang === "ar") {
      setLangState(newLang);
    }
  }, []);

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
