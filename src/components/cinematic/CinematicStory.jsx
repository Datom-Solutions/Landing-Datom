import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../animations/gsapConfig";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { usePinSidebar } from "../../hooks/usePinSidebar";
import { Link } from "../../router/Router";
import "./CinematicStory.css";

/**
 * Shared cinematic scrollytelling layout.
 * Pages supply their own bilingual copy and chapter data; this owns the
 * narrative structure, sticky visuals and scroll-driven reveals.
 */
export function CinematicStory({
  kicker,
  titleLines,
  lead,
  chapters,
  closing,
  scrollHint,
}) {
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const chaptersRef = useRef(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  usePinSidebar(railRef, chaptersRef);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        ".cine-intro__line > span",
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "power4.out",
        }
      );

      gsap.fromTo(
        ".cine-intro__lead, .cine-intro__kicker",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.5, stagger: 0.1, ease: "power3.out" }
      );

      gsap.to(".cine-intro__inner", {
        yPercent: 16,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: ".cine-intro",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.utils.toArray(".cine-chapter").forEach((chapter, index) => {
        gsap.fromTo(
          chapter.querySelectorAll(".cine-reveal"),
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: chapter,
              start: "top 78%",
              once: true,
            },
          }
        );

        ScrollTrigger.create({
          trigger: chapter,
          start: "top 55%",
          end: "bottom 55%",
          onEnter: () => setActive(index),
          onEnterBack: () => setActive(index),
        });
      });

      gsap.fromTo(
        ".cine-closing > *",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".cine-closing", start: "top 80%", once: true },
        }
      );
    },
    { scope: rootRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const jumpTo = (index) => {
    const target = document.getElementById(`cine-chapter-${index + 1}`);
    target?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div ref={rootRef} className="cine">
      <section className="cine-intro">
        <div className="cine-intro__inner site-wrap">
          <span className="cine-intro__kicker font-mono">{kicker}</span>
          <h1 className="cine-intro__title font-display">
            {titleLines.map((line, index) => (
              <span className="cine-intro__line" key={line}>
                <span style={{ color: index === titleLines.length - 1 ? "#3b82f6" : undefined }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="cine-intro__lead">{lead}</p>
          <span className="cine-intro__hint font-mono">{scrollHint} ↓</span>
        </div>
      </section>

      <div className="cine-body">
        <nav className="cine-rail" aria-label={kicker} ref={railRef}>
          {chapters.map((chapter, index) => (
            <button
              key={chapter.title}
              type="button"
              className={`cine-rail__item ${active === index ? "cine-rail__item--active" : ""}`}
              onClick={() => jumpTo(index)}
            >
              <span className="cine-rail__num font-mono">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="cine-rail__label">{chapter.label}</span>
            </button>
          ))}
        </nav>

        <div className="cine-chapters" ref={chaptersRef}>
          {chapters.map((chapter, index) => (
            <article
              className="cine-chapter"
              id={`cine-chapter-${index + 1}`}
              key={chapter.title}
            >
              <div className="cine-chapter__visual" aria-hidden="true">
                {chapter.image ? (
                  <img src={chapter.image} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="cine-chapter__figure font-display">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
                <span className="cine-chapter__label font-mono">
                  {chapter.label}
                </span>
              </div>

              <div className="cine-chapter__copy">
                <span className="cine-reveal cine-chapter__index font-mono">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(chapters.length).padStart(2, "0")}
                </span>
                <h2 className="cine-reveal cine-chapter__title font-display">
                  {chapter.title}
                </h2>
                <p className="cine-reveal cine-chapter__body">{chapter.body}</p>
                {chapter.note && (
                  <p className="cine-reveal cine-chapter__note font-mono">
                    {chapter.note}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="cine-closing">
        <div className="site-wrap cine-closing__inner">
          <h2 className="font-display">{closing.title}</h2>
          <p>{closing.body}</p>
          <Link to={closing.href} className="cine-closing__cta">
            <span>{closing.cta}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
