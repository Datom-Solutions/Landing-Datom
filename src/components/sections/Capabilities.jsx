import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import "./Capabilities.css";

const CAPABILITY_ITEMS = [
  { num: "01", tag: "ERP · CRM · DISPATCH", titleKey: "cap4_t", descKey: "cap4_p", image: "/stack/business-systems.webp" },
  { num: "02", tag: "WEB · MOBILE · APIS", titleKey: "cap1_t", descKey: "cap1_p", image: "/stack/software-engineering.webp" },
  { num: "03", tag: "SAAS · COMMERCE · UX", titleKey: "cap2_t", descKey: "cap2_p", image: "/stack/digital-products.webp" },
  { num: "04", tag: "AI · AUTOMATION · WORKFLOWS", titleKey: "cap3_t", descKey: "cap3_p", image: "/stack/continuous-engineering.webp" },
  { num: "05", tag: "CLOUD · APIS · INFRASTRUCTURE", titleKey: "cap5_t", descKey: "cap5_p", image: "/stack/cloud-integrations.webp" },
  { num: "06", tag: "MONITORING · SECURITY · SUPPORT", titleKey: "cap6_t", descKey: "cap6_p", image: "/stack/continuous-engineering.webp" },
];

export function Capabilities() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const storyRef = useRef(null);
  const mediaRef = useRef(null);
  const listRef = useRef(null);
  const progressFillRef = useRef(null);
  const counterRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !storyRef.current) return;

      const rows = gsap.utils.toArray(".cap-row");
      const slides = gsap.utils.toArray(".capability-slide");
      const progressFill = progressFillRef.current;
      const counterEl = counterRef.current;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 900px)", () => {
        if (!rows.length || !slides.length || !mediaRef.current) return undefined;

        let activeIdx = 0;

        // Pin the center visual card vertically in the middle of the viewport
        // across the staggered 3-column scroll track (ScrollSmoother-safe).
        ScrollTrigger.create({
          trigger: mediaRef.current,
          start: "center center",
          endTrigger: storyRef.current,
          end: () => {
            const mediaHeight = mediaRef.current ? mediaRef.current.offsetHeight : 360;
            return `bottom ${Math.round(window.innerHeight / 2 + mediaHeight / 2)}`;
          },
          pin: mediaRef.current,
          pinSpacing: false,
          pinType: "transform",
          invalidateOnRefresh: true,
        });

        // Staggered text reveal on entry + crisp plateau + smooth exit fade
        rows.forEach((row) => {
          const revealEls = row.querySelectorAll(
            ".cap-row__num, .cap-row__tag, .cap-row__title, .cap-row__desc"
          );

          gsap.set(revealEls, {
            opacity: 0,
            y: 36,
            clipPath: "inset(0% 0% 100% 0%)",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 80%",
              end: "bottom 10%",
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          });

          tl.to(revealEls, {
            opacity: 1,
            y: 0,
            clipPath: "inset(-10% 0% -18% 0%)",
            duration: 0.36,
            stagger: 0.06,
            ease: "power2.out",
          })
            .to(row, { opacity: 1, y: 0, duration: 0.34, ease: "none" })
            .to(row, { opacity: 0.04, y: -28, duration: 0.3, ease: "power1.in" });
        });

        const activateSlide = (nextIdx, immediate = false) => {
          if (nextIdx === activeIdx && !immediate) return;
          const prevIdx = activeIdx;
          activeIdx = nextIdx;

          rows.forEach((row, idx) => {
            row.classList.toggle("is-active", idx === nextIdx);
          });

          slides.forEach((slide, idx) => {
            if (idx === nextIdx) {
              gsap.set(slide, { zIndex: 2 });
              gsap.to(slide, {
                autoAlpha: 1,
                scale: 1,
                duration: immediate ? 0 : 0.4,
                ease: "power2.out",
                overwrite: "auto",
              });
            } else if (idx === prevIdx && !immediate) {
              gsap.set(slide, { zIndex: 1 });
              gsap.to(slide, {
                autoAlpha: 0,
                scale: 1.02,
                duration: 0.32,
                ease: "power2.out",
                overwrite: "auto",
              });
            } else {
              gsap.set(slide, {
                autoAlpha: 0,
                scale: 1.03,
                zIndex: 0,
              });
            }
          });

          if (progressFill) {
            gsap.to(progressFill, {
              scaleY: (nextIdx + 1) / slides.length,
              duration: immediate ? 0 : 0.35,
              ease: "power2.out",
              overwrite: "auto",
            });
          }

          if (counterEl) {
            counterEl.textContent = `${CAPABILITY_ITEMS[nextIdx].num} / 0${slides.length}`;
          }
        };

        const syncActiveSlide = (immediate = false) => {
          const focusY = window.innerHeight * 0.52;
          let closestIdx = 0;
          let minDist = Infinity;

          rows.forEach((row, idx) => {
            const rect = row.getBoundingClientRect();
            const centerY = rect.top + rect.height / 2;
            const dist = Math.abs(centerY - focusY);
            if (dist < minDist) {
              minDist = dist;
              closestIdx = idx;
            }
          });

          activateSlide(closestIdx, immediate);
        };

        activateSlide(0, true);
        syncActiveSlide(true);

        ScrollTrigger.create({
          trigger: storyRef.current,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => syncActiveSlide(false),
          onEnterBack: () => syncActiveSlide(false),
          onUpdate: () => syncActiveSlide(false),
        });

        return undefined;
      });

      mm.add("(max-width: 899px)", () => {
        rows.forEach((row) => {
          row.classList.add("is-active");
          const imageWrap = row.querySelector(".cap-row__image-wrap");
          const revealEls = row.querySelectorAll(
            ".cap-row__num, .cap-row__tag, .cap-row__title, .cap-row__desc"
          );

          if (imageWrap) {
            gsap.set(imageWrap, { opacity: 0, y: 24, scale: 0.97 });
          }
          gsap.set(revealEls, {
            opacity: 0,
            y: 28,
            clipPath: "inset(0% 0% 100% 0%)",
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              once: true,
            },
          });

          if (imageWrap) {
            tl.to(imageWrap, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: ANIMATION_TOKENS.easings.precision,
            });
          }

          tl.to(
            revealEls,
            {
              opacity: 1,
              y: 0,
              clipPath: "inset(-10% 0% -18% 0%)",
              duration: 0.62,
              stagger: 0.08,
              ease: ANIMATION_TOKENS.easings.precision,
              onComplete: () => {
                gsap.set(revealEls, { clearProps: "clipPath" });
              },
            },
            imageWrap ? "-=0.38" : 0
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
      id="capabilities"
      className={`section section--dark capabilities ${reducedMotion ? "capabilities--reduced" : ""}`}
      aria-labelledby="capabilities-title"
    >
      <div className="site-wrap">
        <div className="section-head capabilities__head">
          <div>
            <h2 id="capabilities-title" className="section-title">
              <BlurInText text={t("cap_h")} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
        </div>

        <div ref={storyRef} className="capabilities__story">
          <div ref={mediaRef} className="capabilities__media" aria-hidden="true">
            <div className="capabilities__media-frame">
              {CAPABILITY_ITEMS.map((item, index) => (
                <div
                  key={item.num}
                  className={`capability-slide ${index === 0 ? "is-active" : ""}`}
                >
                  <img
                    src={item.image}
                    alt=""
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "low"}
                    decoding="async"
                  />
                </div>
              ))}
              <span ref={counterRef} className="capabilities__counter font-mono">
                01 / 0{CAPABILITY_ITEMS.length}
              </span>
            </div>
            <div className="capabilities__progress">
              <span ref={progressFillRef} />
            </div>
          </div>

          <ol ref={listRef} className="capabilities__ledger">
            {CAPABILITY_ITEMS.map((item, index) => (
              <li
                key={item.num}
                className={`cap-row ${item.num === "01" ? "cap-row--lead" : ""} ${
                  index === 0 ? "is-active" : ""
                }`}
              >
                <div className="cap-row__image-wrap" aria-hidden="true">
                  <img
                    className="cap-row__image"
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="cap-row__content">
                  <div className="cap-row__main">
                    <span className="cap-row__num font-mono" aria-hidden="true">
                      {item.num}
                    </span>
                    <span className="cap-row__tag font-mono">{item.tag}</span>
                    <h3 className="cap-row__title font-display">{t(item.titleKey)}</h3>
                  </div>
                  <p className="cap-row__desc">{t(item.descKey)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
