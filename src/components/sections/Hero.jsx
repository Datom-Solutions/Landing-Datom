import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { TextType } from '../reactbits/TextType.jsx';
import { AtomLogo } from '../ui/AtomLogo';
import { GlowBorder } from '../ui/GlowBorder';
import './Hero.css';

const GradientASCII = lazy(() => import('../reactbits/HeroBG.jsx'));

export function Hero() {
  const { t, dir } = useLanguage();
  const heroRef = useRef(null);
  const visualRef = useRef(null);
  const reducedMotion = useReducedMotion();
  // Mount the WebGL ASCII field after first paint so shader compile +
  // glyph-atlas work never blocks LCP/main-thread contiguity.
  const [showAscii, setShowAscii] = useState(false);
  const [asciiDpr] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(max-width: 767px)').matches ? 0.65 : 1,
  );

  useEffect(() => {
    if (reducedMotion) return undefined;
    if (typeof window === 'undefined') return undefined;

    // Capability fallback for low-end / no-GPU / software-rendered devices.
    const prefersReducedData = window.matchMedia?.('(prefers-reduced-data: reduce)')?.matches;
    const lowEnd =
      (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 2);
    if (prefersReducedData || lowEnd) return undefined;

    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) return undefined;
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '') : '';
      if (/swiftshader|llvmpipe|softpipe|software|mesa offscreen/i.test(renderer)) return undefined;
    } catch {
      return undefined;
    }

    // Mount just after first paint: lighter settings below keep the
    // shader/atlas cost off the critical path, and its intro fade
    // hides the join.
    const timeoutId = window.setTimeout(() => setShowAscii(true), 350);
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion]);

  // Pause decorative animations when hero is off-screen.
  useEffect(() => {
    const el = heroRef.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => el.classList.toggle('is-offscreen', !entry.isIntersecting),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

    let rafId = 0;
    let lastEvent = null;
    const onMove = (event) => {
      lastEvent = event;
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const e = lastEvent;
        if (!e) return;
        const rect = hero.getBoundingClientRect();
        const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
        const yRatio = (e.clientY - rect.top) / rect.height - 0.5;

        hero.style.setProperty('--pointer-x', `${e.clientX - rect.left}px`);
        hero.style.setProperty('--pointer-y', `${e.clientY - rect.top}px`);

        // Gentle interactive 3D perspective shift on the dashboard shell
        gsap.to('.preview-shell', {
          rotateY: -3 + xRatio * 8,
          rotateX: 2 - yRatio * 8,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto',
        });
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
      if (rafId) window.cancelAnimationFrame(rafId);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) return;

      // Text/shell entrance is handled by the CSS data-reveal system
      // (pre-hidden before first paint, so no pop/flicker on load).

      // ── Premium Atmosphere Intro ──
      gsap.fromTo(
        '.hero__atmosphere',
        { opacity: 0, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
        0,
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
      {/* ASCII data-horizon background (WebGL) — rendered on phone and
          desktop alike; the component pauses under reduced motion and
          the fixed .data-horizon layer shows through if WebGL is absent. */}
      <div className="hero__atmosphere" aria-hidden="true">
        {showAscii ? (
          <Suspense fallback={null}>
            <GradientASCII
              colors={['#1d4ed8', '#2563eb', '#38bdf8', '#bfdbfe']}
              shape="horizon"
              characters="010101#"
              cellSize={14}
              density={0.42}
              glyphOpacity={0.4}
              glow={0.1}
              depthOfField={0}
              flicker={0.05}
              softness={0.6}
              scale={1.05}
              flow={0.2}
              speed={0.28}
              gradientOpacity={0.55}
              grain={0.04}
              variation={0}
              mouseInteraction
              scrambleRadius={0.08}
              clickEffect="none"
              intro
              dpr={asciiDpr}
              lightMode={false}
            />
          </Suspense>
        ) : null}
      </div>

      <div className="site-wrap hero__inner">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title font-display">
            <span className="sr-only">
              Custom software that saves time and money — Datom Solutions
            </span>
            <span aria-hidden="true">
              <span className="hero__line hero__line--first" data-reveal>
                {t('h1_a')}
              </span>
              <span
                className="hero__line hero__line--second"
                data-reveal
                style={{ '--reveal-delay': '50ms' }}
              >
                <TextType
                  texts={
                    dir === 'rtl'
                      ? ['بتوفّر وقتك.', 'بتقلّل تكاليفك.', 'بتنهي العمل.', 'بتحل.']
                      : ['that saves time.', 'that cuts costs.', 'that ends work.', 'that fixes.']
                  }
                  typingSpeed={50}
                  deletingSpeed={40}
                  pauseDuration={1400}
                  loop
                  cursor
                />
              </span>
            </span>
          </h1>

          <p className="hero__lede font-body" data-reveal style={{ '--reveal-delay': '110ms' }}>
            {t('lede')}
          </p>

          {/* Reveal lives on the container, not the items: the container
              carries the border/background box, so animating only the
              items left an empty box visible before the intro ran. */}
          <div
            className="hero__proof"
            aria-label={t('proof_preview_label')}
            data-reveal
            style={{ '--reveal-delay': '160ms' }}
          >
            <div className="hero__proof-item">
              <span className="hero__proof-value font-display">{t('proof_preview_value')}</span>
              <span className="hero__proof-label font-mono">{t('proof_preview_label')}</span>
            </div>
            <div className="hero__proof-item">
              <span className="hero__proof-value font-display">{t('proof_scope_value')}</span>
              <span className="hero__proof-label font-mono">{t('proof_scope_label')}</span>
            </div>
          </div>

          <div className="hero__actions" data-reveal style={{ '--reveal-delay': '250ms' }}>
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
            <a href="#work" className="btn btn--ghost-light">
              <span>{t('cta_work')}</span>
            </a>
          </div>
        </div>

        <div ref={visualRef} className="hero__visual" aria-hidden="true">
          <div className="preview-shell" data-reveal="zoom" style={{ '--reveal-delay': '190ms' }}>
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
                  <div
                    className="preview-metric"
                    data-reveal="fade"
                    style={{ '--reveal-delay': '300ms' }}
                  >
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
                  <div
                    className="preview-metric"
                    data-reveal="fade"
                    style={{ '--reveal-delay': '345ms' }}
                  >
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
                  <div
                    className="preview-metric"
                    data-reveal="fade"
                    style={{ '--reveal-delay': '385ms' }}
                  >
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
        </div>
      </div>
    </section>
  );
}
