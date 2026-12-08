import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import { PROCESS_STEPS } from "../../data/process";
import "./Process.css";

const STEP_METAS = [
  { phase: "PHASE 01", deliverable: "Technical Architecture Map" },
  { phase: "PHASE 02", deliverable: "Executive Consensus" },
  { phase: "PHASE 03", deliverable: "Bespoke UI Design Preview" },
  { phase: "PHASE 04", deliverable: "Zero-Risk Walkthrough" },
  { phase: "PHASE 05", deliverable: "Fixed-Cost Agreement" },
  { phase: "PHASE 06", deliverable: "Production Launch & 90-Day SLA" },
];

export function Process() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Head Reveal ──
      gsap.fromTo(
        ".process .section-intro",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: ".process .section-head",
            start: "top 85%",
            once: true,
          },
        }
      );

      // ── Process Track Entrance ──
      const steps = gsap.utils.toArray(".process-step");
      gsap.fromTo(
        steps,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      // ── Scroll-Linked Interactive Progress Line & Active Step Synchronizer ──
      const fill = progressFillRef.current;
      if (fill && trackRef.current) {
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 75%",
              end: "bottom 45%",
              scrub: 0.5,
              onUpdate: (self) => {
                const p = self.progress;
                const activeIndex = Math.min(
                  steps.length - 1,
                  Math.floor(p * steps.length)
                );
                steps.forEach((step, idx) => {
                  if (idx <= activeIndex) {
                    step.classList.add("process-step--active");
                  } else {
                    step.classList.remove("process-step--active");
                  }
                });
              },
            },
          }
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section section--dark process"
      aria-labelledby="process-title"
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <span className="section-eyebrow font-mono">{t("proc_eyebrow")}</span>
            <h2 id="process-title" className="section-title">
              <BlurInText text={t("proc_h2")} by="words" duration={0.65} stagger={0.04} />
            </h2>
          </div>
          <p className="section-intro">{t("proc_sub")}</p>
        </div>

        {/* Scroll-driven connecting progress track */}
        <div className="process__progress-container" aria-hidden="true">
          <div ref={progressFillRef} className="process__progress-fill" />
        </div>

        <ol ref={trackRef} className="process__track">
          {PROCESS_STEPS.map((step, idx) => {
            const meta = STEP_METAS[idx] || { phase: `PHASE 0${idx + 1}`, deliverable: "" };
            return (
              <li
                key={step.stepNumber}
                className="process-step"
              >
                <div className="process-step__top">
                  <span className="process-step__node font-mono">
                    {step.stepNumber}
                  </span>
                  <span className="process-step__phase font-mono">
                    {meta.phase}
                  </span>
                </div>
                <div className="process-step__body">
                  <h3 className="font-display">{t(step.titleKey)}</h3>
                  <p>{t(step.descKey)}</p>
                </div>
                <div className="process-step__foot font-mono">
                  <span className="process-step__chk">●</span>
                  <span>{meta.deliverable}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
