import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import {
  gsap,
  ScrollTrigger,
  ANIMATION_TOKENS,
  scrollToTarget,
} from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import { PROCESS_STEPS } from "../../data/process";
import "./Process.css";

const STEP_METAS = [
  { deliverableKey: "proc_d1" },
  { deliverableKey: "proc_d2" },
  { deliverableKey: "proc_d3" },
  { deliverableKey: "proc_d4" },
  { deliverableKey: "proc_d5" },
  { deliverableKey: "proc_d6" },
];

export function Process() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const stepperRef = useRef(null);
  const stepperFillRef = useRef(null);
  const timelineRef = useRef(null);
  const spineFillRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const jumpToPhase = (index) => {
    const cards = sectionRef.current?.querySelectorAll(".process-card");
    const target = cards?.[index];
    if (!target) return;
    const offset = window.innerWidth >= 900 ? 200 : 96;
    scrollToTarget(target, { smooth: !reducedMotion, offset });
  };

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !timelineRef.current) return;

      const cards = gsap.utils.toArray(".process-card");
      const stepperBtns = gsap.utils.toArray(".process-stepper__btn");
      const intro = sectionRef.current.querySelector(".process__intro");
      const spineFill = spineFillRef.current;
      const stepperFill = stepperFillRef.current;
      const mm = gsap.matchMedia();

      if (intro) {
        gsap.fromTo(
          intro,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: ANIMATION_TOKENS.easings.smooth,
            scrollTrigger: {
              trigger: intro,
              start: "top 88%",
              once: true,
            },
          }
        );
      }

      const setActivePhase = (activeIdx) => {
        cards.forEach((card, idx) => {
          card.classList.toggle("is-active", idx === activeIdx);
          card.classList.toggle("is-passed", idx < activeIdx);
        });
        stepperBtns.forEach((btn, idx) => {
          btn.classList.toggle("is-active", idx === activeIdx);
          btn.classList.toggle("is-passed", idx < activeIdx);
          btn.setAttribute("aria-current", idx === activeIdx ? "step" : "false");
        });
      };

      setActivePhase(0);

      // Per-card reveal from hidden state as the user scrolls down
      cards.forEach((card) => {
        const node = card.querySelector(".process-card__node");
        const revealEls = card.querySelectorAll(
          ".process-card__eyebrow, .process-card__title, .process-card__desc, .process-card__deliverable"
        );

        gsap.set(card, { opacity: 0, y: 28 });
        if (node) gsap.set(node, { scale: 0.7, opacity: 0 });
        gsap.set(revealEls, { opacity: 0, y: 18 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 84%",
            once: true,
          },
        });

        tl.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.62,
          ease: ANIMATION_TOKENS.easings.precision,
        });

        if (node) {
          tl.to(
            node,
            { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.7)" },
            "<0.05"
          );
        }

        tl.to(
          revealEls,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.06,
            ease: ANIMATION_TOKENS.easings.precision,
          },
          "-=0.42"
        );
      });

      // Vertical spine fill + active milestone tracking
      if (spineFill) {
        gsap.set(spineFill, { scaleY: 0 });
        if (stepperFill) gsap.set(stepperFill, { scaleX: 0 });

        let lastActive = 0;

        ScrollTrigger.create({
          trigger: timelineRef.current,
          start: "top 68%",
          end: "bottom 56%",
          scrub: 0.2,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(spineFill, { scaleY: self.progress });
            if (stepperFill) gsap.set(stepperFill, { scaleX: self.progress });

            const focusY = window.innerHeight * 0.34;
            let closestIdx = 0;
            let minDist = Infinity;
            cards.forEach((card, idx) => {
              const rect = card.getBoundingClientRect();
              const centerY = rect.top + rect.height / 2;
              const dist = Math.abs(centerY - focusY);
              if (dist < minDist) {
                minDist = dist;
                closestIdx = idx;
              }
            });

            if (closestIdx !== lastActive) {
              lastActive = closestIdx;
              setActivePhase(closestIdx);
            }
          },
        });
      }

      // Pin the compact 6-phase stepper bar on desktop while traversing the timeline
      mm.add("(min-width: 900px)", () => {
        if (!stepperRef.current) return undefined;

        ScrollTrigger.create({
          trigger: stepperRef.current,
          start: "top 88px",
          endTrigger: timelineRef.current,
          end: () => {
            const h = stepperRef.current ? stepperRef.current.offsetHeight : 64;
            return `bottom ${Math.round(88 + h + 32)}`;
          },
          pin: stepperRef.current,
          pinSpacing: false,
          pinType: "transform",
          invalidateOnRefresh: true,
        });

        return undefined;
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion, dir], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className={`section section--dark process ${reducedMotion ? "process--reduced" : ""}`}
      aria-labelledby="process-title"
    >
      <div className="site-wrap">
        <header className="process__head">
          <h2 id="process-title" className="section-title process__title">
            <BlurInText text={t("proc_h2")} by="words" duration={0.65} stagger={0.04} />
          </h2>
          <p className="section-intro process__intro">{t("proc_sub")}</p>
        </header>

        <nav
          ref={stepperRef}
          className="process-stepper"
          aria-label={t("proc_h")}
        >
          <div className="process-stepper__track" aria-hidden="true">
            <span ref={stepperFillRef} className="process-stepper__fill" />
          </div>
          <ol className="process-stepper__list">
            {PROCESS_STEPS.map((step, idx) => (
              <li key={step.stepNumber} className="process-stepper__item">
                <button
                  type="button"
                  className={`process-stepper__btn ${idx === 0 ? "is-active" : ""}`}
                  onClick={() => jumpToPhase(idx)}
                >
                  <span className="process-stepper__num font-mono">0{idx + 1}</span>
                  <span className="process-stepper__label">{t(step.titleKey)}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <div ref={timelineRef} className="process__timeline">
          <div className="process__spine" aria-hidden="true">
            <span ref={spineFillRef} className="process__spine-fill" />
          </div>

          <ol className="process__cards">
            {PROCESS_STEPS.map((step, idx) => {
              const meta = STEP_METAS[idx] || { deliverableKey: "" };
              return (
                <li
                  key={step.stepNumber}
                  className={`process-card ${idx === 0 ? "is-active" : ""}`}
                >
                  <span className="process-card__node font-mono" aria-hidden="true">
                    0{idx + 1}
                  </span>

                  <div className="process-card__surface">
                    <div className="process-card__head">
                      <span className="process-card__eyebrow font-mono">
                        {t("proc_phase")} 0{idx + 1}
                      </span>
                      <span className="process-card__deliverable font-mono">
                        <span className="process-card__deliverable-dot" aria-hidden="true" />
                        {t(meta.deliverableKey)}
                      </span>
                    </div>

                    <div className="process-card__body">
                      <h3 className="process-card__title font-display">
                        {t(step.titleKey)}
                      </h3>
                      <p className="process-card__desc">{t(step.descKey)}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
