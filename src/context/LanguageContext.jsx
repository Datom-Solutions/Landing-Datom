import { useState, useEffect, useCallback } from 'react';
import { translations } from '../data/translations';
import { LanguageContext } from './languageContextDef';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('datom-lang');
      if (saved === 'ar' || saved === 'en') return saved;
    } catch {
      // Fallback
    }
    return 'en';
  });

  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  useEffect(() => {
    try {
      localStorage.setItem('datom-lang', lang);
    } catch {
      // Ignore storage write issues
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [lang, isRTL]);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const setLang = useCallback((newLang) => {
    if (newLang === 'en' || newLang === 'ar') {
      setLangState(newLang);
    }
  }, []);

  const t = useCallback(
    (key) => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[lang] || entry.en || key;
    },
    [lang],
  );

  return (
    <LanguageContext.Provider value={{ lang, isRTL, dir, toggleLang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
