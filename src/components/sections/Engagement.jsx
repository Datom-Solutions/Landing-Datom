import { lazy, Suspense, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNearViewport } from '../../hooks/useNearViewport';
import { useLiteMode } from '../../hooks/usePerformanceMode';
import { BlurInText } from '../ui/BlurInText';
import datom from '../../assets/datom-logo.png';
import { TEAM_MEMBERS } from '../../data/team';
import './Engagement.css';

// The reflective card and the hanging lanyards are the heaviest parts of the
// page (WebGL + three.js). Load them only when the section approaches the
// viewport instead of shipping them in the initial bundle.
const Lanyard = lazy(() => import('../ui/Lanyard'));
const ReflectiveCard = lazy(() => import('../reactbits/ReflectiveCard'));

const MODELS = [
  {
    badgeKey: 'c1_badge',
    titleKey: 'c1_h',
    descKey: 'c1_p',
    pointsKey: 'c1_points',
    number: '01',
    tag: 'COMPLETE HANDOVER',
    isAccent: false,
  },
  {
    badgeKey: 'c2_badge',
    titleKey: 'c2_h',
    descKey: 'c2_p',
    pointsKey: 'c2_points',
    number: '02',
    tag: 'CONTINUOUS ENGINEERING & SLA',
    isAccent: true,
  },
];

function ModelBody({ model, t }) {
  return (
    <>
      <span className="engagement-card__watermark font-display" aria-hidden="true">
        {model.number}
      </span>
      <div className="engagement-card__top">
        <div className="engagement-card__tags">
          <span className="engagement-card__badge font-mono">{t(model.badgeKey)}</span>
          <span className="engagement-card__tag font-mono">{model.tag}</span>
        </div>
        <span className="engagement-card__number font-mono">{model.number}</span>
      </div>
      <h3 className="font-display">{t(model.titleKey)}</h3>
      <p>{t(model.descKey)}</p>
      <ul role="list">
        {t(model.pointsKey).map((point) => (
          <li key={point}>
            <span className="engagement-card__chk font-mono" aria-hidden="true">
              ✓
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Engagement() {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const modelsRef = useRef(null);
  const teamRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const liteMode = useLiteMode();
  const nearViewport = useNearViewport(sectionRef, '900px 0px');
  const heavyReady = nearViewport && !liteMode;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      // ── Head Reveal ──
      gsap.fromTo(
        '.engagement .section-intro',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: '.engagement .section-head',
            start: 'top 85%',
            once: true,
          },
        },
      );

      // ── Engagement Models Entrance ──
      const models = gsap.utils.toArray('.engagement-card');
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
            start: 'top 82%',
            once: true,
          },
        },
      );

      // ── Engineering Team Grid Entrance ──
      const teamCards = gsap.utils.toArray('.team-card');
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
            start: 'top 80%',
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
            <span className="section-eyebrow font-mono">{t('eng_eyebrow')}</span>
            <h2 id="engagement-title" className="section-title">
              <BlurInText text={t('eng_h')} by="words" duration={0.65} stagger={0.045} />
            </h2>
          </div>
          <p className="section-intro">{t('eng_sub')}</p>
        </div>

        {/* Distinctive Asymmetric Engagement Models */}
        <div ref={modelsRef} className="engagement__models">
          {MODELS.map((model) => {
            const isReflective = model.number === '02';

            if (!isReflective) {
              return (
                <article
                  key={model.number}
                  className={`engagement-card ${model.isAccent ? 'engagement-card--accent' : ''}`}
                >
                  <ModelBody model={model} t={t} />
                </article>
              );
            }

            if (!heavyReady) {
              return (
                <article
                  key={model.number}
                  className="engagement-card engagement-card--no-frame engagement-card--accent"
                >
                  <ModelBody model={model} t={t} />
                </article>
              );
            }

            return (
              <Suspense
                key={model.number}
                fallback={
                  <article className="engagement-card engagement-card--no-frame engagement-card--accent">
                    <ModelBody model={model} t={t} />
                  </article>
                }
              >
                <ReflectiveCard
                  className="engagement-card engagement-card--no-frame engagement-card--accent"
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
                  <ModelBody model={model} t={t} />
                </ReflectiveCard>
              </Suspense>
            );
          })}
        </div>

        <p className="engagement__note font-mono">{t('after_note')}</p>

        {/* Engineering Team Section */}
        <div className="engagement__team" id="team">
          <div className="engagement__team-head">
            <div>
              <span className="section-eyebrow font-mono">06 / LEADERSHIP &amp; SYSTEMS</span>
              <h3 className="font-display">{t('team_h2')}</h3>
            </div>
            <p>{t('team_sub2')}</p>
          </div>
          <div ref={teamRef} className="engagement__team-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <article key={member.id} className="team-card">
                <div className="team-card__stage">
                  <div className="team-card__hud" aria-hidden="true">
                    <span className="team-card__index font-mono">0{index + 1}</span>
                    <span className="team-card__hint font-mono">{t('team_lanyard_hint')}</span>
                  </div>
                  {heavyReady ? (
                    <Suspense
                      fallback={
                        <img
                          className="team-card__placeholder"
                          src={member.photo}
                          alt=""
                          width="270"
                          height="338"
                          loading="lazy"
                          decoding="async"
                          aria-hidden="true"
                        />
                      }
                    >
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
                    </Suspense>
                  ) : (
                    <img
                      className="team-card__placeholder"
                      src={member.photo}
                      alt=""
                      width="270"
                      height="338"
                      loading="lazy"
                      decoding="async"
                      aria-hidden="true"
                    />
                  )}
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
