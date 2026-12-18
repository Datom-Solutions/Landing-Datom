import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import { PORTFOLIO } from "../../data/portfolio";
import "./Work.css";

/**
 * Work Section - Vertical editorial showcase.
 * Each project is a live site embedded in its own tall card, alternating
 * left and right down the page, revealed one after another on scroll.
 */
export function Work() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.utils.toArray(".work-card-v").forEach((card, index) => {
        const fromRight = index % 2 === 0;
        const x = (fromRight ? 40 : -40) * (dir === "rtl" ? -1 : 1);

        gsap.fromTo(
          card,
          { opacity: 0, y: 28, x },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion, dir], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section work-section"
      aria-labelledby="work-title"
    >
      <div className="site-wrap work-vertical">
        <header className="work-vertical__head">
          <h2 id="work-title" className="section-title">
            <BlurInText text={t("work_h2")} by="words" duration={0.65} stagger={0.04} />
          </h2>
          <p className="work-vertical__sub">{t("work_sub2")}</p>
        </header>

        <div className="work-vertical__list">
          {PORTFOLIO.map((project, index) => (
            <article
              key={project.id}
              className={`work-card-v work-card-v--${index % 2 === 0 ? "right" : "left"}`}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="work-card"
                aria-label={`${project.title} — ${t(project.tagKey)}`}
              >
                <picture>
                  <source
                    srcSet={`${project.image.replace(".jpg", ".webp")} 900w, ${project.image.replace(".jpg", "-600.webp")} 600w`}
                    sizes="(min-width: 900px) 50vw, 100vw"
                    type="image/webp"
                  />
                  <img
                    src={project.image}
                    srcSet={`${project.image.replace(".jpg", "-600.jpg")} 600w, ${project.image} 900w`}
                    sizes="(min-width: 900px) 50vw, 100vw"
                    alt={t(project.altKey)}
                    width={900}
                    height={1200}
                    className="work-card__shot"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </picture>

                <div className="work-card__info">
                  <div className="work-card__top">
                    <div className="work-card__badge">
                      <span className="work-card__badge-dot" aria-hidden="true" />
                      <span className="work-card__badge-text font-mono">
                        {t(project.tagKey)}
                      </span>
                    </div>
                    {project.dateKey && (
                      <span className="work-card__date font-mono">
                        {t(project.dateKey)}
                      </span>
                    )}
                  </div>

                  <div className="work-card__content">
                    <h3 className="work-card__title font-display">
                      {project.title}
                    </h3>
                    <p className="work-card__desc">{t(project.descKey)}</p>
                  </div>

                  <div className="work-card__bottom">
                    <span className="work-card__cta font-mono">
                      {t("live_deployment")}
                    </span>
                    <div className="work-card__arrow-btn" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {dir === "rtl" ? (
                          <>
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                          </>
                        ) : (
                          <>
                            <line x1="5" y1="12" x2="19" y2="12" />
                            <polyline points="12 5 19 12 12 19" />
                          </>
                        )}
                      </svg>
                    </div>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
