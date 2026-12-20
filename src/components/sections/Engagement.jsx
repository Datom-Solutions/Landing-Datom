import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import datom from "../../assets/datom-logo.webp";

const Lanyard = lazy(() => import("../ui/Lanyard"));
import { TEAM_MEMBERS } from "../../data/team";
import "./Engagement.css";

const MODELS = [
  {
    badgeKey: "c1_badge",
    titleKey: "c1_h",
    descKey: "c1_p",
    pointsKey: "c1_points",
    number: "01",
    tagKey: "c1_tag",
    isAccent: false,
  },
  {
    badgeKey: "c2_badge",
    titleKey: "c2_h",
    descKey: "c2_p",
    pointsKey: "c2_points",
    number: "02",
    tagKey: "c2_tag",
    isAccent: true,
  },
];

export function Engagement() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const modelsRef = useRef(null);
  const teamRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [mountedCount, setMountedCount] = useState(0);
  const [activeMember, setActiveMember] = useState(0);
  const swipeStart = useRef(null);
  const teamTotal = TEAM_MEMBERS.length;

  const shiftMember = (step) =>
    setActiveMember((current) => (current + step + teamTotal) % teamTotal);

  const onSwipeStart = (event) => {
    swipeStart.current = event.touches[0]?.clientX ?? null;
  };

  const onSwipeEnd = (event) => {
    if (swipeStart.current === null) return;
    const dx =
      (event.changedTouches[0]?.clientX ?? swipeStart.current) - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) < 40) return;
    shiftMember(dx < 0 ? 1 : -1);
  };

  // Mount the WebGL lanyards only when the team grid nears the viewport,
  // staggering creation across frames so all four mount without freezing.
  useEffect(() => {
    const node = teamRef.current;
    let rafId = 0;
    let cancelled = false;
    const startStaggeredMount = () => {
      let count = 0;
      const step = () => {
        if (cancelled) return;
        count += 1;
        setMountedCount(count);
        if (count < teamTotal) {
          rafId = requestAnimationFrame(step);
        }
      };
      step();
    };

    if (!node || !("IntersectionObserver" in window)) {
      startStaggeredMount();
      return () => {
        cancelled = true;
        cancelAnimationFrame(rafId);
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startStaggeredMount();
        }
      },
      { rootMargin: "250px" }
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [teamTotal]);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Head Reveal ──
      gsap.fromTo(
        ".engagement .section-intro",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: ".engagement .section-head",
            start: "top 85%",
            once: true,
          },
        },
      );

      // ── Engagement Models Entrance ──
      const isMobile = window.innerWidth < 768;
      const models = gsap.utils.toArray(".engagement-card");
      gsap.fromTo(
        models,
        { opacity: 0, y: isMobile ? 20 : 36, scale: isMobile ? 0.98 : 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: modelsRef.current,
            start: "top 82%",
            once: true,
          },
        },
      );

      // Animate the carousel container rather than individual .team-lanyard
      // nodes, so GSAP never overrides React's inline carousel transform/opacity.
      gsap.fromTo(
        ".team-stack",
        { y: isMobile ? 18 : 28 },
        {
          y: 0,
          duration: 0.75,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: teamRef.current,
            start: "top 90%",
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="engagement"
      className="section section--dark engagement"
      aria-labelledby="engagement-title"
    >
      <div className="site-wrap">
        <div className="section-head">
          <div>
            <h2 id="engagement-title" className="section-title">
              <BlurInText
                text={t("eng_h")}
                by="words"
                duration={0.65}
                stagger={0.045}
              />
            </h2>
          </div>
          <p className="section-intro">{t("eng_sub")}</p>
        </div>

        {/* Distinctive Asymmetric Engagement Models */}
        <div ref={modelsRef} className="engagement__models">
          {MODELS.map((model) => (
            <article
              key={model.number}
              className={`engagement-card ${model.isAccent ? "engagement-card--accent" : ""}`}
            >
              <div className="engagement-card__top">
                <div className="engagement-card__tags">
                  <span className="engagement-card__badge font-mono">
                    {t(model.badgeKey)}
                  </span>
                  <span className="engagement-card__tag font-mono">
                    {t(model.tagKey)}
                  </span>
                </div>
                <span className="engagement-card__number font-mono">
                  {model.number}
                </span>
              </div>
              <h3 className="font-display">{t(model.titleKey)}</h3>
              <p>{t(model.descKey)}</p>
              <ul role="list">
                {t(model.pointsKey).map((point) => (
                  <li key={point}>
                    <span className="engagement-card__mark" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="engagement__note font-mono">{t("after_note")}</p>

        {/* Engineering Team Section */}
        <div className="engagement__team" id="team">
          <div className="engagement__team-head">
            <div>
              <h3 className="font-display">{t("team_h2")}</h3>
            </div>
            <p>{t("team_sub2")}</p>
          </div>
          <div
            ref={teamRef}
            className="engagement__team-carousel"
            onTouchStart={onSwipeStart}
            onTouchEnd={onSwipeEnd}
          >
            <div className="team-stack">
              {TEAM_MEMBERS.map((member, index) => {
                let offset = index - activeMember;
                if (offset > teamTotal / 2) offset -= teamTotal;
                if (offset < -teamTotal / 2) offset += teamTotal;
                const depth = Math.abs(offset);
                const isActive = offset === 0;
                const shouldMount = index < mountedCount;

                return (
                  <div
                    key={member.id}
                    className={`team-lanyard ${isActive ? "team-lanyard--active" : ""}`}
                    style={{
                      zIndex: 10 - depth,
                      opacity: isActive ? 1 : Math.max(0.32, 0.72 - (depth - 1) * 0.25),
                      transform: `translateX(calc(${offset} * var(--team-spread))) scale(${1 - depth * 0.08})`,
                    }}
                    aria-hidden={!isActive}
                  >
                    {shouldMount && (
                      <Suspense fallback={null}>
                        <Lanyard
                          frontImage={member.photo}
                          backImage={datom}
                          strapImage={datom}
                          imageFit="cover"
                          cardColor="#050912"
                          orientation="portrait"
                          finish="glossy"
                          cornerRadius={0.38}
                          size={0.78}
                          anchor="center"
                          strapLength={0.26}
                          strapColor="#132136"
                          strapWidth={0.62}
                          metal="silver"
                          gravity={1}
                          damping={0.55}
                          elasticity={0.45}
                          breeze={isActive ? 0.35 : 0}
                          interactive={isActive}
                          intro={!reducedMotion}
                          className="team-lanyard__canvas"
                        />
                      </Suspense>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="team-carousel__caption" aria-live="polite">
              <strong className="font-display">{t(TEAM_MEMBERS[activeMember].nameKey)}</strong>
              <span className="font-mono">{t(TEAM_MEMBERS[activeMember].roleKey)}</span>
              <span className="team-carousel__hint font-mono">{t("team_lanyard_hint")}</span>
            </div>

            <div className="team-carousel__controls">
              <button
                type="button"
                className="team-carousel__btn"
                onClick={() => shiftMember(-1)}
                aria-label={t("portfolio_previous")}
              >
                {dir === "rtl" ? "→" : "←"}
              </button>
              <div className="team-carousel__dots">
                {TEAM_MEMBERS.map((member, index) => (
                  <button
                    key={member.id}
                    type="button"
                    className={`team-carousel__dot ${
                      index === activeMember ? "team-carousel__dot--active" : ""
                    }`}
                    onClick={() => setActiveMember(index)}
                    aria-label={t(member.nameKey)}
                    aria-current={index === activeMember ? "true" : undefined}
                  />
                ))}
              </div>
              <button
                type="button"
                className="team-carousel__btn"
                onClick={() => shiftMember(1)}
                aria-label={t("portfolio_next")}
              >
                {dir === "rtl" ? "←" : "→"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
