import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import { TEAM_MEMBERS } from '../../data/team';
import './Engagement.css';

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
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const modelsRef = useRef(null);
  const teamRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [activeTeam, setActiveTeam] = useState(0);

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

      // ── Engineering Team Deck Entrance ──
      const teamCards = gsap.utils.toArray('.team-card');
      gsap.fromTo(
        teamCards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: ANIMATION_TOKENS.easings.precision,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  useEffect(() => {
    const root = teamRef.current;
    if (!root) return undefined;

    const cards = Array.from(root.querySelectorAll('.team-card'));
    if (!cards.length) return undefined;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = root.getBoundingClientRect();
      const mid = rect.left + rect.width / 2;
      const maxDist = rect.width * 0.55;
      let closest = 0;
      let closestDist = Infinity;

      cards.forEach((card, i) => {
        const r = card.getBoundingClientRect();
        const cardMid = r.left + r.width / 2;
        const d = Math.abs(cardMid - mid);
        if (d < closestDist) {
          closestDist = d;
          closest = i;
        }
        const dist = (cardMid - mid) / Math.max(maxDist, 1);
        const clamped = Math.max(-1, Math.min(1, dist));
        const abs = Math.abs(clamped);
        const scale = 1 - abs * 0.04;
        const y = abs * 8;

        card.style.transform = `translateY(${y}px) scale(${scale})`;
        card.style.zIndex = String(10 - Math.round(abs * 10));
      });
      setActiveTeam((prev) => (prev === closest ? prev : closest));
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    // Center the first card on mount for the "hand of cards" feel.
    const first = cards[0];
    if (first) {
      const rr = root.getBoundingClientRect();
      const cr = first.getBoundingClientRect();
      root.scrollLeft += cr.left + cr.width / 2 - (rr.left + rr.width / 2);
    }

    update();
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Desktop drag-to-scroll (pointer) for the "card hand" feel.
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let pid = null;

    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      startX = e.clientX;
      startLeft = root.scrollLeft;
      pid = e.pointerId;
      root.classList.add('is-dragging');
    };
    const onMove = (e) => {
      if (!down || e.pointerId !== pid) return;
      root.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onUp = (e) => {
      if (e.pointerId !== pid) return;
      down = false;
      pid = null;
      root.classList.remove('is-dragging');
    };

    root.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      root.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      root.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const scrollTeam = (step) => {
    const root = teamRef.current;
    if (!root) return;
    const card = root.querySelector('.team-card');
    const amount = card ? card.offsetWidth + 24 : 320;
    const sign = dir === 'rtl' ? -1 : 1;
    root.scrollBy({ left: step * amount * sign, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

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
          {MODELS.map((model) => (
            <article
              key={model.number}
              className={`engagement-card ${model.isAccent ? 'engagement-card--accent' : ''}`}
            >
              <ModelBody model={model} t={t} />
            </article>
          ))}
        </div>

        <p className="engagement__note font-mono">{t('after_note')}</p>

        {/* Engineering Team Section */}
        <div className="engagement__team" id="team">
          <div className="engagement__team-head">
            <div>
              <span className="section-eyebrow font-mono">{t('team_section_eyebrow')}</span>
              <h3 className="font-display">{t('team_h2')}</h3>
            </div>
            <div className="engagement__team-head-aside">
              <p>{t('team_sub2')}</p>
              <div className="team-deck__controls">
                <span className="team-deck__hint font-mono">DRAG / SWIPE</span>
                <div className="team-deck__buttons">
                  <button
                    type="button"
                    className="team-deck__btn"
                    aria-label="Previous team member"
                    onClick={() => scrollTeam(-1)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M15 18l-6-6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="team-deck__btn"
                    aria-label="Next team member"
                    onClick={() => scrollTeam(1)}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M9 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="team-deck" aria-label="Team members">
            <div className="team-deck__bg-index font-display" aria-hidden="true">
              0{activeTeam + 1}
            </div>
            <div className="team-deck__side team-deck__side--left font-mono" aria-hidden="true">
              <span className="team-deck__side-line" />
              <span className="team-deck__side-text">DATOM TEAM</span>
            </div>
            <div className="team-deck__side team-deck__side--right font-mono" aria-hidden="true">
              <span className="team-deck__side-text">SCROLL TO EXPLORE</span>
              <span className="team-deck__side-line" />
            </div>
            <div ref={teamRef} className="team-deck__track">
              {TEAM_MEMBERS.map((member, index) => (
                <article key={member.id} className="team-card">
                  <div className="team-card__stage">
                    <div className="team-card__hud" aria-hidden="true">
                      <span className="team-card__index font-mono">0{index + 1}</span>
                      <span className="team-card__hint font-mono">PROFILE</span>
                    </div>
                    <img
                      className="team-card__portrait"
                      src={member.photo}
                      alt={t(member.nameKey)}
                      width="540"
                      height="676"
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                    />
                  </div>
                  <div className="team-card__meta">
                    <h4>{t(member.nameKey)}</h4>
                    <p className="font-mono">{t(member.roleKey)}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="team-deck__status" aria-hidden="true">
              <span className="team-deck__count font-mono">
                <span className="team-deck__count-current">0{activeTeam + 1}</span>
                <span className="team-deck__count-sep">/</span>
                <span>0{TEAM_MEMBERS.length}</span>
              </span>
              <div className="team-deck__progress">
                <span
                  className="team-deck__progress-fill"
                  style={{ width: `${((activeTeam + 1) / TEAM_MEMBERS.length) * 100}%` }}
                />
              </div>
              <span className="team-deck__active-name font-mono">
                {t(TEAM_MEMBERS[activeTeam]?.nameKey || TEAM_MEMBERS[0].nameKey)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
