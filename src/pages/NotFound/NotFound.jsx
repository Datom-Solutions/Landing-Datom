import { useLanguage } from "../../hooks/useLanguage";
import { usePageMeta } from "../../hooks/usePageMeta";
import { Link } from "../../router/Router";
import "./NotFound.css";

const COPY = {
  en: {
    label: "404",
    title: "This page is not part of the system.",
    body: "The link may be old, or the page may have moved. The homepage is a good place to restart.",
    cta: "Back to homepage",
  },
  ar: {
    label: "٤٠٤",
    title: "الصفحة دي مش جزء من النظام.",
    body: "ممكن الرابط قديم أو الصفحة اتغيرت. الصفحة الرئيسية مكان كويس تبدأ منه.",
    cta: "الرجوع للرئيسية",
  },
};

export function NotFound() {
  const { lang } = useLanguage();
  const copy = COPY[lang] ?? COPY.en;

  usePageMeta({ title: `${copy.label} — Datom`, description: copy.body });

  return (
    <section className="notfound">
      <div className="notfound__inner site-wrap">
        <span className="notfound__label font-mono">{copy.label}</span>
        <h1 className="notfound__title font-display">{copy.title}</h1>
        <p className="notfound__body">{copy.body}</p>
        <Link to="/" className="notfound__cta">
          {copy.cta}
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
