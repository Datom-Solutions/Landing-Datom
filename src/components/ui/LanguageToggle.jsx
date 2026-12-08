import { useLanguage } from "../../hooks/useLanguage";
import "./LanguageToggle.css";

export function LanguageToggle({ className = "" }) {
  const { lang, toggleLang, t } = useLanguage();
  const nextLabel = lang === "ar" ? "English" : "العربية";

  return (
    <button
      type="button"
      className={`lang-toggle ${className}`}
      onClick={toggleLang}
      aria-label={`${nextLabel} — ${t("switch_lang")}`}
    >
      <span className="lang-toggle__code">{nextLabel}</span>
    </button>
  );
}
