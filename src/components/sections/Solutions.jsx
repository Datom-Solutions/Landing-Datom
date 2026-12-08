import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import "./Solutions.css";

const SOLUTIONS = [
  {
    fromKey: "sol_p1_from",
    toKey: "sol_p1_to",
    frictionTag: "DISJOINTED / MANUAL",
    flowTag: "AUTOMATED ERP",
    stat: "10x DISPATCH SPEED",
  },
  {
    fromKey: "sol_p2_from",
    toKey: "sol_p2_to",
    frictionTag: "SLOW / GENERIC",
    flowTag: "SUB-SECOND SPEED",
    stat: "100 LIGHTHOUSE",
  },
  {
    fromKey: "sol_p3_from",
    toKey: "sol_p3_to",
    frictionTag: "VENDOR LOCK-IN",
    flowTag: "FULL CONTROL",
    stat: "100% REPO ACCESS",
  },
  {
    fromKey: "sol_p4_from",
    toKey: "sol_p4_to",
    frictionTag: "SCATTERED METRICS",
    flowTag: "UNIFIED TRUTH",
    stat: "REAL-TIME SYNC",
  },
];

export function Solutions() {
  const { t, dir, lang } = useLanguage();
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const isAr = lang === "ar";

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Head Reveal ──
      gsap.fromTo(
        ".solutions .section-intro",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: ".solutions .section-head",
            start: "top 85%",
            once: true,
          },
        }
      );

      // ── Transformation Panels Sequential Reveal ──
      const rows = gsap.utils.toArray(".solution-card");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 82%",
          once: true,
        },
      });

      tl.fromTo(
        rows,
        { opacity: 0, y: 35, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: ANIMATION_TOKENS.easings.precision,
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion, dir], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="solutions"
      className="section section--light solutions"
      aria-labelledby="solutions-title"
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <span className="section-eyebrow font-mono">{t("sol_eyebrow")}</span>
            <h2 id="solutions-title" className="section-title">
              <BlurInText text={t("sol_h")} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro">{t("sol_sub")}</p>
        </div>

        {/* ── High-Contrast Transformation Grid ── */}
        <div ref={listRef} className="solutions__grid">
          {SOLUTIONS.map((solution, index) => (
            <article
              key={solution.fromKey}
              className="solution-card"
            >
              <div className="solution-card__index-col">
                <span className="solution-card__index font-mono">0{index + 1}</span>
              </div>

              {/* The Friction State */}
              <div className="solution-card__side solution-card__side--friction">
                <div className="solution-card__badge-row">
                  <span className="solution-card__badge solution-card__badge--friction font-mono">
                    <span className="solution-card__dot solution-card__dot--red" />
                    {isAr ? "الوضع التقليدي" : solution.frictionTag}
                  </span>
                </div>
                <h3 className="solution-card__text solution-card__text--friction font-display">
                  {t(solution.fromKey)}
                </h3>
              </div>

              {/* The Transformation Bridge */}
              <div className="solution-card__bridge" aria-hidden="true">
                <div className="solution-card__arrow">
                  <svg viewBox="0 0 32 14" fill="none">
                    <path
                      d={dir === "rtl" ? "M31 7H1M1 7L7 1M1 7L7 13" : "M1 7H31M31 7L25 1M31 7L25 13"}
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* The Sovereign Flow State */}
              <div className="solution-card__side solution-card__side--flow">
                <div className="solution-card__badge-row">
                  <span className="solution-card__badge solution-card__badge--flow font-mono">
                    <span className="solution-card__dot solution-card__dot--green" />
                    {isAr ? "مع داتوم" : solution.flowTag}
                  </span>
                  <span className="solution-card__stat font-mono">
                    {solution.stat}
                  </span>
                </div>
                <h4 className="solution-card__text solution-card__text--flow font-display">
                  {t(solution.toKey)}
                </h4>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
