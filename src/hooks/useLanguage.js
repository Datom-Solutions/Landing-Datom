import { useContext } from "react";
import { LanguageContext } from "../context/languageContextDef";

export function useLanguage() {
  return useContext(LanguageContext);
}
