import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { TextType } from '../reactbits/TextType.jsx';
import { AtomLogo } from '../ui/AtomLogo';
import { GlowBorder } from '../ui/GlowBorder';
import GradientASCII from '../reactbits/HeroBG.jsx';
import { useLiteMode } from '../../hooks/usePerformanceMode';
import './Hero.css';

export function Hero() {
  const { t, dir } = useLanguage();
  const heroRef = useRef(null);
  const visualRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const liteMode = useLiteMode();

  // Mouse tilt interaction on desktop
  useEffect(() => {
    const hero = heroRef.current;
    const visual = visualRef.current;
    if (!hero || !visual || reducedMotion) return undefined;
    if (
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return undefined;
    }

    const onMove = (event) => {
      const rect = hero.getBoundingClientRect();
      const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
      const yRatio = (event.clientY - rect.top) / rect.height - 0.5;

      hero.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      hero.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);

      // Gentle interactive 3D perspective shift on the dashboard shell
      gsap.to('.preview-shell', {
        rotateY: -3 + xRatio * 8,
        rotateX: 2 - yRatio * 8,
        duration: 0.8,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const onLeave = () => {
      hero.style.removeProperty('--pointer-x');
      hero.style.removeProperty('--pointer-y');
      gsap.to('.preview-shell', {
        rotateY: -3,
        rotateX: 2,
        duration: 1.2,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline({ defaults: { ease: ANIMATION_TOKENS.easings.precision } });

      // ── Initial Coordinated Entrance ──
      tl.fromTo(
        '.hero__title .hero__line',
        { opacity: 0, y: 32, skewY: 1 },
        { opacity: 1, y: 0, skewY: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' },
      )
        .fromTo(
          '.hero__lede',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' },
          '-=0.45',
        )
        .fromTo(
          '.hero__proof-item',
          { opacity: 0, y: 14, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(1.4)' },
          '-=0.4',
        )
        .fromTo(
          '.hero__actions .btn',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' },
          '-=0.35',
        )
        // 3D Dashboard shell entrance
        .fromTo(
          '.preview-shell',
          { opacity: 0, y: 48, scale: 0.94, rotateX: 10, rotateY: -6 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 2,
            rotateY: -3,
            duration: 1.1,
            ease: 'power3.out',
          },
          '-=0.85',
        )
        // Internal metric cards reveal
        .fromTo(
          '.preview-metric',
          { opacity: 0, y: 16, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.08, ease: 'power2.out' },
          '-=0.55',
        )
        // Activity chart bars upward growth
        .fromTo(
          '.preview-activity__chart span',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.6, stagger: 0.03, ease: 'power2.out' },
          '-=0.45',
        )
        // Floating chips entrance with soft bounce
        .fromTo(
          '.hero__chip',
          { opacity: 0, scale: 0.75, y: 14 },
          { opacity: 1, scale: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'back.out(1.6)' },
          '-=0.4',
        );

      // ── Premium Atmosphere Intro ──
      gsap.fromTo(
        '.hero__atmosphere',
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
        0,
      );

      // Subtle background particles fade in
      gsap.fromTo(
        '.hero__atmosphere canvas',
        { opacity: 0, filter: 'blur(2px)' },
        { opacity: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' },
        0.2,
      );

      // ── Scroll-Linked Parallax Architecture ──
      const mm = gsap.matchMedia();
      mm.add('(min-width: 900px)', () => {
        // Binary background subtle depth shift on scroll
        gsap.to('.hero__atmosphere', {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Dashboard preview elevation on scroll
        gsap.to(visualRef.current, {
          y: 45,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });

        // Floating chips with staggered parallax velocities
        gsap.to('.hero__chip--one', {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
        gsap.to('.hero__chip--two', {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
        gsap.to('.hero__chip--three', {
          y: -55,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.4,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: heroRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero section--dark"
      dir={dir}
      aria-labelledby="hero-title"
      tabIndex={-1}
    >
      <div className="hero__atmosphere" aria-hidden="true">
        {liteMode ? (
          <div className="hero__atmosphere-fallback" />
        ) : (
          <GradientASCII
            colors={['#132ea3', '#1e4fd8', '#38bdf8', '#cfe1ff']}
            shape="horizon"
            characters=" 010101#"
            cellSize={18}
            density={0.34}
            glyphOpacity={0.28}
            glow={0.08}
            depthOfField={0}
            flicker={0.06}
            softness={0.6}
            scale={1.05}
            flow={0.2}
            speed={0.28}
            gradientOpacity={0.66}
            grain={0.04}
            variation={0}
            mouseInteraction
            scrambleRadius={0.08}
            clickEffect="none"
            intro
            dpr={1}
            lightMode={false}
          />
        )}
      </div>

      <div className="site-wrap hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title font-display">
            <span className="hero__line hero__line--first" aria-hidden="true">
              {t('h1_a')}
            </span>
            <span className="hero__line hero__line--second" aria-hidden="true">
              <TextType
                texts={
                  dir === 'rtl'
                    ? ['في الصميم.', 'في كل حل.', 'يقود النمو.', 'يصنع الفارق.']
                    : [
                        'at its core.',
                        'in every solution.',
                        'that drives growth.',
                        'that makes the difference.',
                      ]
                }
                typingSpeed={75}
                deletingSpeed={40}
                pauseDuration={2200}
                loop
                cursor
              />
            </span>
            {/* Stable, screen-reader-friendly heading while the typewriter
                animation cycles through its phrases. */}
            <span className="sr-only">
              {t('h1_a')} {t('h1_b')}
            </span>
          </h1>

          <p className="hero__lede font-body">{t('lede')}</p>

          <div className="hero__proof" aria-label={t('proof_preview_label')}>
            <div className="hero__proof-item">
              <span className="hero__proof-value font-display">{t('proof_preview_value')}</span>
              <span className="hero__proof-label font-mono">{t('proof_preview_label')}</span>
            </div>
            <div className="hero__proof-item">
              <span className="hero__proof-value font-display">{t('proof_scope_value')}</span>
              <span className="hero__proof-label font-mono">{t('proof_scope_label')}</span>
            </div>
          </div>

          <div className="hero__actions">
            <GlowBorder
              radius={999}
              width={1.5}
              duration={3}
              arc={1}
              glow={0.7}
              className="hero__cta-glow"
              contentClassName="hero__cta-inner"
            >
              <a href="#contact" className="hero__cta-link">
                <svg
                  className="hero__cta-spark"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3Z" />
                  <path d="M19 15l0.7 2.3L22 18l-2.3 0.7L19 21l-0.7-2.3L16 18l2.3-0.7L19 15Z" />
                </svg>
                <span>{t('cta_start')}</span>
              </a>
            </GlowBorder>
            <a href="#capabilities" className="btn btn--ghost-light">
              <span>{t('cta_work')}</span>
            </a>
          </div>
        </div>

        <div ref={visualRef} className="hero__visual" aria-hidden="true">
          <div className="preview-shell">
            <div className="preview-shell__bar">
              <span className="preview-shell__dots">
                <i />
                <i />
                <i />
              </span>
            </div>

            <div className="preview-shell__body">
              <aside className="preview-rail">
                <AtomLogo size={20} className="preview-rail__logo" />
                <span className="preview-rail__item preview-rail__item--active" />
                <span className="preview-rail__item" />
                <span className="preview-rail__item" />
                <span className="preview-rail__item" />
              </aside>

              <div className="preview-main">
                <div className="preview-main__head">
                  <span className="preview-main__title">{t('visual_module')}</span>
                </div>
                <p className="preview-main__caption font-mono">{t('visual_caption')}</p>

                <div className="preview-metrics">
                  {/* Card 1 — Workflows */}
                  <div className="preview-metric">
                    <div className="preview-metric__info">
                      <span className="preview-metric__label font-mono">{t('visual_metric1')}</span>
                      <div className="preview-metric__data">
                        <span className="preview-metric__num">2,847</span>
                        <span className="preview-metric__trend preview-metric__trend--up">
                          ↑12%
                        </span>
                      </div>
                    </div>
                    <svg viewBox="0 0 60 22" preserveAspectRatio="none" aria-hidden="true">
                      <polyline points="0,18 10,14 20,16 30,7 40,10 50,4 60,2" />
                    </svg>
                  </div>

                  {/* Card 2 — Tasks Routed */}
                  <div className="preview-metric">
                    <div className="preview-metric__info">
                      <span className="preview-metric__label font-mono">{t('visual_metric2')}</span>
                      <div className="preview-metric__data">
                        <span className="preview-metric__num">14.2K</span>
                        <span className="preview-metric__trend preview-metric__trend--down">
                          ↓3%
                        </span>
                      </div>
                    </div>
                    <svg viewBox="0 0 60 22" preserveAspectRatio="none" aria-hidden="true">
                      <polyline points="0,16 12,17 24,10 36,13 48,6 60,7" />
                    </svg>
                  </div>

                  {/* Card 3 — Uptime */}
                  <div className="preview-metric">
                    <div className="preview-metric__info">
                      <span className="preview-metric__label font-mono">{t('visual_metric3')}</span>
                      <div className="preview-metric__data">
                        <span className="preview-metric__num">99.8%</span>
                        <span className="preview-metric__trend preview-metric__trend--flat">
                          30d
                        </span>
                      </div>
                    </div>
                    <svg viewBox="0 0 60 22" preserveAspectRatio="none" aria-hidden="true">
                      <polyline points="0,12 10,9 20,11 30,8 40,9 50,5 60,6" />
                    </svg>
                  </div>
                </div>

                <div className="preview-activity">
                  <span className="preview-activity__title font-mono">{t('visual_activity')}</span>
                  <div className="preview-activity__chart">
                    {[38, 62, 44, 78, 56, 90, 68, 82, 54, 72, 48, 86].map((height, index) => (
                      <span
                        key={index}
                        style={{
                          height: `${height}%`,
                          animationDelay: `${index * 70}ms`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="preview-rows">
                  <span>
                    <i />
                    <b />
                    <em />
                  </span>
                  <span>
                    <i />
                    <b />
                    <em />
                  </span>
                  <span>
                    <i />
                    <b />
                    <em />
                  </span>
                </div>
              </div>
            </div>
          </div>

          <span className="hero__chip hero__chip--one">Strategy</span>
          <span className="hero__chip hero__chip--two">Engineering</span>
          <span className="hero__chip hero__chip--three">Scale</span>
        </div>
      </div>
    </section>
  );
}
