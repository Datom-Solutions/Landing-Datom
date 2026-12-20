import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./Solutions.css";

const SOLUTIONS = [
  { fromKey: "sol_p1_from", toKey: "sol_p1_to" },
  { fromKey: "sol_p2_from", toKey: "sol_p2_to" },
  { fromKey: "sol_p3_from", toKey: "sol_p3_to" },
  { fromKey: "sol_p4_from", toKey: "sol_p4_to" },
];

export function Solutions() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !listRef.current) return;

      const rows = gsap.utils.toArray(".solution-row");
      const mm = gsap.matchMedia();

      mm.add("(min-width: 860px)", () => {
        rows.forEach((row) => {
          const beforeCol = row.querySelector(".solution-row__col--before");
          const bridge = row.querySelector(".solution-bridge");
          const bridgeFill = row.querySelector(".solution-bridge__fill");
          const bridgePill = row.querySelector(".solution-bridge__pill");
          const afterCol = row.querySelector(".solution-row__col--after");

          gsap.set(beforeCol, { opacity: 0, y: 28 });
          gsap.set(bridge, { opacity: 0 });
          if (bridgeFill) gsap.set(bridgeFill, { scaleX: 0 });
          if (bridgePill) gsap.set(bridgePill, { scale: 0.78, opacity: 0 });
          gsap.set(afterCol, {
            opacity: 0,
            y: 34,
            clipPath: "inset(0% 0% 100% 0%)",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 84%",
              end: "bottom 14%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          });

          tl.to(beforeCol, { opacity: 1, y: 0, duration: 0.22, ease: "power2.out" }, 0)
            .to(bridge, { opacity: 1, duration: 0.14, ease: "power1.out" }, 0.08);

          if (bridgeFill) {
            tl.to(bridgeFill, { scaleX: 1, duration: 0.24, ease: "power2.out" }, 0.08);
          }
          if (bridgePill) {
            tl.to(
              bridgePill,
              { scale: 1, opacity: 1, duration: 0.2, ease: "back.out(1.4)" },
              0.14
            );
          }

          tl.to(
            afterCol,
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(-10% 0% -18% 0%)",
              duration: 0.28,
              ease: "power2.out",
            },
            0.16
          )
            .to(row, { opacity: 1, y: 0, duration: 0.3, ease: "none" }, 0.44)
            .to(row, { opacity: 0.28, y: -12, duration: 0.26, ease: "power1.in" }, 0.74);
        });

        return undefined;
      });

      mm.add("(max-width: 859px)", () => {
        rows.forEach((row) => {
          const beforeCol = row.querySelector(".solution-row__col--before");
          const bridge = row.querySelector(".solution-bridge");
          const bridgeFill = row.querySelector(".solution-bridge__fill");
          const bridgePill = row.querySelector(".solution-bridge__pill");
          const afterCol = row.querySelector(".solution-row__col--after");

          gsap.set(beforeCol, { opacity: 0, y: 20 });
          gsap.set(bridge, { opacity: 0 });
          if (bridgeFill) gsap.set(bridgeFill, { scaleY: 0 });
          if (bridgePill) gsap.set(bridgePill, { scale: 0.8, opacity: 0 });
          gsap.set(afterCol, {
            opacity: 0,
            y: 26,
            clipPath: "inset(0% 0% 100% 0%)",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              once: true,
            },
          });

          tl.to(beforeCol, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: ANIMATION_TOKENS.easings.precision,
          }).to(
            bridge,
            {
              opacity: 1,
              duration: 0.3,
              ease: ANIMATION_TOKENS.easings.precision,
            },
            "-=0.3"
          );

          if (bridgeFill) {
            tl.to(
              bridgeFill,
              { scaleY: 1, duration: 0.42, ease: ANIMATION_TOKENS.easings.expo },
              "<"
            );
          }
          if (bridgePill) {
            tl.to(
              bridgePill,
              { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.6)" },
              "-=0.25"
            );
          }

          tl.to(
            afterCol,
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(-10% 0% -18% 0%)",
              duration: 0.65,
              ease: ANIMATION_TOKENS.easings.precision,
              onComplete: () => {
                gsap.set(afterCol, { clearProps: "clipPath" });
              },
            },
            "-=0.26"
          );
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
      id="solutions"
      className={`section section--dark solutions ${reducedMotion ? "solutions--reduced" : ""}`}
      aria-labelledby="solutions-title"
    >
      <div className="site-wrap">
        <h2 id="solutions-title" className="sr-only">
          {t("sol_h")}
        </h2>

        <ol ref={listRef} className="solutions__ledger">
          {SOLUTIONS.map((solution, idx) => (
            <li key={solution.fromKey} className="solution-row">
              <div className="solution-row__col solution-row__col--before">
                <span className="solution-row__label font-mono">
                  <span className="solution-row__dot" aria-hidden="true" />
                  {t("sol_before")}
                </span>
                <p className="solution-row__before font-display">{t(solution.fromKey)}</p>
              </div>

              <div className="solution-bridge" aria-hidden="true">
                <span className="solution-bridge__rail">
                  <span className="solution-bridge__fill" />
                </span>
                <span className="solution-bridge__pill">
                  <span className="solution-bridge__orb" />
                  <span className="solution-bridge__bars">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="solution-bridge__index font-mono">0{idx + 1}</span>
                </span>
              </div>

              <div className="solution-row__col solution-row__col--after">
                <span className="solution-row__label solution-row__label--accent font-mono">
                  <span className="solution-row__dot solution-row__dot--live" aria-hidden="true" />
                  {t("sol_after")}
                </span>
                <h3 className="solution-row__after font-display">{t(solution.toKey)}</h3>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
