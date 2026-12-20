import { useMemo, useState } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import CircularCarousel from "../ui/CircularCarousel";
import { PORTFOLIO } from "../../data/portfolio";
import "./Work.css";

export function Work() {
  const { t, dir } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const project = PORTFOLIO[activeIndex] ?? PORTFOLIO[0];

  const items = useMemo(
    () => PORTFOLIO.map((item) => ({ id: item.id, src: item.image, alt: t(item.altKey), title: item.title })),
    [t]
  );

  const moveBy = (delta) => {
    setActiveIndex((current) => (current + delta + PORTFOLIO.length) % PORTFOLIO.length);
  };

  return (
    <section id="work" className="section work-section" aria-labelledby="work-title" dir={dir}>
      <div className="site-wrap work-gallery">
        <header className="work-gallery__head">
          <div>
            <h2 id="work-title" className="section-title">
              <BlurInText text={t("work_h2")} by="words" duration={0.65} stagger={0.04} />
            </h2>
          </div>
          <p className="work-gallery__sub">{t("work_sub2")}</p>
        </header>

        <div className="work-gallery__stage">
          <CircularCarousel
            items={items}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
            reducedMotion={reducedMotion}
            ariaLabel={dir === "rtl" ? "معرض أعمال داتوم" : "Datom project gallery"}
          />

          <div className="work-gallery__controls" aria-label={dir === "rtl" ? "عناصر التحكم في المعرض" : "Gallery controls"}>
            <button type="button" onClick={() => moveBy(-1)} aria-label={t("portfolio_previous")}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={dir === "rtl" ? "M5 12h14m-6-6 6 6-6 6" : "M19 12H5m6-6-6 6 6 6"} /></svg>
            </button>
            <div className="work-gallery__dots" role="tablist" aria-label={dir === "rtl" ? "المشاريع" : "Projects"}>
              {PORTFOLIO.map((item, index) => (
                <button key={item.id} type="button" role="tab" aria-selected={index === activeIndex} aria-label={`${item.title}, ${index + 1} of ${PORTFOLIO.length}`} className={index === activeIndex ? "is-active" : ""} onClick={() => setActiveIndex(index)} />
              ))}
            </div>
            <button type="button" onClick={() => moveBy(1)} aria-label={t("portfolio_next")}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={dir === "rtl" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} /></svg>
            </button>
          </div>
        </div>

        <article className="work-gallery__detail" aria-live="polite">
          <div className="work-gallery__detail-top">
            <span className="work-gallery__index font-mono">{String(activeIndex + 1).padStart(2, "0")} / {String(PORTFOLIO.length).padStart(2, "0")}</span>
            <span className="work-gallery__tag font-mono">{t(project.tagKey)}</span>
            {project.dateKey && <span className="work-gallery__date font-mono">{t(project.dateKey)}</span>}
          </div>
          <div className="work-gallery__detail-body">
            <div>
              <h3 className="font-display">{project.title}</h3>
              <p>{t(project.descKey)}</p>
            </div>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="work-gallery__visit">
              <span>{t("live_deployment")}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={dir === "rtl" ? "M19 12H5m6-6-6 6 6 6" : "M5 12h14m-6-6 6 6-6 6"} /></svg>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Work;
