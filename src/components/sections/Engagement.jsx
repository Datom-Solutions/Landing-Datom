import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BlurInText } from "../ui/BlurInText";
import Lanyard from "../ui/Lanyard";
import datom from "../../assets/datom-logo.png";
import {
  TEAM_MEMBERS,
  LANYARD_STRAP_IMAGE,
  getTeamBadgeBack,
} from "../../data/team";
import ReflectiveCard from "../reactbits/ReflectiveCard";
import "./Engagement.css";

const MODELS = [
  {
    badgeKey: "c1_badge",
    titleKey: "c1_h",
    descKey: "c1_p",
    pointsKey: "c1_points",
    number: "01",
    tag: "COMPLETE HANDOVER",
    isAccent: false,
  },
  {
    badgeKey: "c2_badge",
    titleKey: "c2_h",
    descKey: "c2_p",
    pointsKey: "c2_points",
    number: "02",
    tag: "CONTINUOUS ENGINEERING & SLA",
    isAccent: true,
  },
];

export function Engagement() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const modelsRef = useRef(null);
  const teamRef = useRef(null);
  const reducedMotion = useReducedMotion();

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
      const models = gsap.utils.toArray(".engagement-card");
      gsap.fromTo(
        models,
        { opacity: 0, y: 40, scale: 0.96 },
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

      // ── Engineering Team Grid Entrance ──
      const teamCards = gsap.utils.toArray(".team-card");
      gsap.fromTo(
        teamCards,
        { opacity: 0, y: 30, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: ANIMATION_TOKENS.easings.precision,
          scrollTrigger: {
            trigger: teamRef.current,
            start: "top 80%",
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
            <span className="section-eyebrow font-mono">
              {t("eng_eyebrow")}
            </span>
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
          {MODELS.map((model) =>
            model.number === "02" ? (
              <ReflectiveCard
                key={model.number}
                className="engagement-card engagement-card--no-frame"
                videoSrc="https://pub-83e64ae1e33e48af8b975504b766711d.r2.dev/reflection.mp4"
                webcam={false}
                theme="dark"
                metalness={1}
                roughness={0.3}
                blurStrength={6}
                glare={1}
                grayscale={0.7}
                shine={1.5}
                enableTilt={false}
                width={950}
                height={250}
              >
                <div className="engagement-card__top">
                  <div className="engagement-card__tags">
                    <span className="engagement-card__badge font-mono">
                      {t(model.badgeKey)}
                    </span>
                    <span className="engagement-card__tag font-mono">
                      {model.tag}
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
                      <span
                        className="engagement-card__chk font-mono"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </ReflectiveCard>
            ) : (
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
                      {model.tag}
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
                      <span
                        className="engagement-card__chk font-mono"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ),
          )}
        </div>

        <p className="engagement__note font-mono">{t("after_note")}</p>

        {/* Engineering Team Section */}
        <div className="engagement__team" id="team">
          <div className="engagement__team-head">
            <div>
              <span className="section-eyebrow font-mono">
                06 / LEADERSHIP & SYSTEMS
              </span>
              <h3 className="font-display">{t("team_h2")}</h3>
            </div>
            <p>{t("team_sub2")}</p>
          </div>
          <div ref={teamRef} className="engagement__team-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <article key={member.id} className="team-card">
                <div className="team-card__stage">
                  <div className="team-card__hud" aria-hidden="true">
                    <span className="team-card__index font-mono">
                      0{index + 1}
                    </span>
                    <span className="team-card__hint font-mono">
                      {t("team_lanyard_hint")}
                    </span>
                  </div>
                  <Lanyard
                    frontImage={member.photo}
                    backImage={datom}
                    strapImage={datom}
                    imageFit="cover"
                    cardColor="#050912"
                    orientation="portrait"
                    finish="glossy"
                    cornerRadius={0.38}
                    size={0.64}
                    anchor="center"
                    strapLength={0.26}
                    strapColor="#132136"
                    strapWidth={0.62}
                    metal="silver"
                    gravity={1}
                    damping={0.55}
                    elasticity={0.45}
                    breeze={0.4}
                    interactive
                    intro={!reducedMotion}
                    className="team-card__lanyard"
                  />
                </div>
                <div className="team-card__meta">
                  <h4>{t(member.nameKey)}</h4>
                  <p className="font-mono">{t(member.roleKey)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
