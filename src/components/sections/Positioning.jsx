import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./Positioning.css";

const PILLARS = [
  { titleKey: "pos_f1_t", descKey: "pos_f1_d" },
  { titleKey: "pos_f3_t", descKey: "pos_f3_d" },
  { titleKey: "pos_f4_t", descKey: "pos_f4_d" },
];

export function Positioning() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const statementRef = useRef(null);
  const gridRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const isMobile = window.innerWidth < 768;

      if (statementRef.current) {
        gsap.fromTo(
          statementRef.current,
          { opacity: 0, y: isMobile ? 20 : 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: ANIMATION_TOKENS.easings.precision,
            scrollTrigger: {
              trigger: statementRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      const items = gsap.utils.toArray(".pos-pillar");
      gsap.fromTo(
        items,
        { opacity: 0, y: isMobile ? 20 : 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".pos-pillar__rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: ANIMATION_TOKENS.easings.expo,
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="section section--dark positioning"
      aria-labelledby="positioning-title"
    >
      <div className="site-wrap">
        <h2 id="positioning-title" className="sr-only">
          {t("why_h")}
        </h2>

        <div className="positioning__scroll-column">
          <div ref={statementRef} className="positioning__statement">
            <p className="font-display">{t("pos_h")}</p>
          </div>

          <div ref={gridRef} className="positioning__pillars">
            {PILLARS.map((pillar) => (
              <article key={pillar.titleKey} className="pos-pillar">
                <span className="pos-pillar__rule" aria-hidden="true" />
                <h3 className="font-display">{t(pillar.titleKey)}</h3>
                <p>{t(pillar.descKey)}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
