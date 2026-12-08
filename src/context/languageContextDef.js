import { createContext } from "react";

export const LanguageContext = createContext({
  lang: "en",
  isRTL: false,
  dir: "ltr",
  toggleLang: () => {},
  setLang: () => {},
  t: (key) => key,
});
