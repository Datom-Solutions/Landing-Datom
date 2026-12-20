import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollSmoother, ScrollTrigger } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import { PORTFOLIO } from '../../data/portfolio';
import './Work.css';

/**
 * Work Section - Editorial Project Showcase
 * Faithfully redesigned following the clean, minimal, editorial design reference:
 * - Pure light surface with generous padding and 26px rounded corners
 * - Top row: Category badge with green square indicator + muted date
 * - Main content: Large, prominent editorial title + controlled description
 * - Bottom row: "VIEW PROJECT" text CTA + square lime-green arrow button with corner notch
 */
export function Work() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const deckRef = useRef(null);
  const triggerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll directly to a specific project index
  const scrollToProject = (index) => {
    const clampedIndex = (index + PORTFOLIO.length) % PORTFOLIO.length;
    setActiveIndex(clampedIndex);

    if (triggerRef.current) {
      const st = triggerRef.current;
      const progress = clampedIndex / (PORTFOLIO.length - 1);
      const targetScroll = st.start + (st.end - st.start) * progress;
      const smoother = ScrollSmoother.get();
      if (smoother) {
        smoother.scrollTo(targetScroll, true);
      } else {
        window.scrollTo({
          top: targetScroll,
          behavior: 'smooth',
        });
      }
    } else {
      const panels = deckRef.current?.querySelectorAll('.work-panel');
      if (panels && panels[clampedIndex]) {
        panels[clampedIndex].scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current || !deckRef.current) return;

      const panels = gsap.utils.toArray('.work-panel');
      const total = panels.length;
      if (total === 0) return;

      const mm = gsap.matchMedia();

      // ── Desktop Physical Stacking Animation (min-width: 768px) ──
      mm.add('(min-width: 768px)', () => {
        panels.forEach((panel, i) => {
          if (i === 0) {
            gsap.set(panel, {
              y: 0,
              yPercent: 0,
              scale: 1,
              opacity: 1,
              zIndex: 10,
              visibility: 'visible',
            });
          } else {
            gsap.set(panel, {
              yPercent: 105,
              scale: 0.98,
              opacity: 0,
              zIndex: 10 + i,
              visibility: 'visible',
            });
          }
        });

        const scrollDistance = (total - 1) * 1050;

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: `+=${scrollDistance}`,
            pin: true,
            pinType: 'transform',
            pinSpacing: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(total - 1, Math.max(0, Math.round(self.progress * (total - 1))));
              setActiveIndex(idx);
            },
          },
        });

        triggerRef.current = tl.scrollTrigger;

        for (let i = 0; i < total - 1; i++) {
          const nextPanel = panels[i + 1];

          tl.to(
            nextPanel,
            {
              yPercent: 0,
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: 'power2.inOut',
            },
            i,
          );

          tl.to(
            panels[i],
            {
              y: -20,
              scale: 0.965,
              opacity: 0.6,
              duration: 1,
              ease: 'power2.inOut',
            },
            i,
          );

          for (let p = 0; p < i; p++) {
            const depth = i - p + 1;
            const stackY = depth === 2 ? -38 : -52;
            const stackScale = depth === 2 ? 0.935 : 0.91;
            const stackOpacity = depth === 2 ? 0.35 : 0.15;

            tl.to(
              panels[p],
              {
                y: stackY,
                scale: stackScale,
                opacity: stackOpacity,
                duration: 1,
                ease: 'power2.inOut',
              },
              i,
            );
          }
        }
      });

      // ── Mobile Touch Layout (max-width: 767px) ──
      mm.add('(max-width: 767px)', () => {
        panels.forEach((panel, idx) => {
          gsap.set(panel, {
            y: 0,
            yPercent: 0,
            scale: 1,
            opacity: 1,
            filter: 'none',
            visibility: 'visible',
            zIndex: 10 + idx,
          });

          ScrollTrigger.create({
            trigger: panel,
            start: 'top 30%',
            end: 'bottom 30%',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          });
        });
      });

      return () => mm.revert();
    },
    {
      scope: sectionRef,
      dependencies: [reducedMotion, dir],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section section--dark work-section"
      aria-labelledby="work-title"
    >
      <div ref={stageRef} className="work-showcase__stage">
        <div className="site-wrap work-showcase__container">
          {/* Section Header & Interactive Project HUD */}
          <div className="work-showcase__header">
            <div className="work-showcase__heading-box" data-reveal>
              <span className="section-eyebrow font-mono">{t('work_eyebrow')}</span>
              <h2 id="work-title" className="section-title work-showcase__title">
                <BlurInText text={t('work_h2')} by="words" duration={0.65} stagger={0.04} />
              </h2>
              <p className="work-showcase__sub" data-reveal style={{ '--reveal-delay': '140ms' }}>
                {t('work_sub2')}
              </p>
              <a
                className="work-showcase__next-cta"
                href="#contact"
                data-reveal="fade"
                style={{ '--reveal-delay': '240ms' }}
              >
                {t('work_cta_line')} <span>{t('cta_preview_btn')}</span>
              </a>
            </div>

            {/* Project Quick-Selector Pagination */}
            <div
              className="work-showcase__nav"
              data-reveal="fade"
              style={{ '--reveal-delay': '200ms' }}
              role="group"
              aria-label={t('work_projects_list')}
            >
              <div className="work-showcase__pills">
                {PORTFOLIO.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={activeIndex === idx}
                    className={`work-showcase__pill ${activeIndex === idx ? 'work-showcase__pill--active' : ''}`}
                    onClick={() => scrollToProject(idx)}
                  >
                    <span className="font-mono">0{idx + 1}</span>
                    <span className="work-showcase__pill-title">{item.title}</span>
                  </button>
                ))}
              </div>

              {/* Counter HUD */}
              <div className="work-showcase__counter font-mono" aria-live="polite">
                <span className="work-showcase__counter-current">0{activeIndex + 1}</span>
                <span className="work-showcase__counter-sep">/</span>
                <span className="work-showcase__counter-total">0{PORTFOLIO.length}</span>
              </div>
            </div>
          </div>

          {/* Clean Editorial Physical Deck Container */}
          <div ref={deckRef} className="work-showcase__deck">
            {PORTFOLIO.map((project, index) => {
              const isCurrent = activeIndex === index;
              return (
                <div
                  key={project.id}
                  className={`work-panel ${isCurrent ? 'work-panel--active' : ''}`}
                  aria-hidden={!isCurrent && !reducedMotion}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-card"
                    tabIndex={isCurrent ? 0 : -1}
                  >
                    {/* Left Column: Editorial Information & CTA */}
                    <div className="work-card__info">
                      <div className="work-card__top">
                        <div className="work-card__badge">
                          <span className="work-card__badge-dot" aria-hidden="true" />
                          <span className="work-card__badge-text font-mono">
                            {t(project.tagKey)}
                          </span>
                        </div>
                        <span className="work-card__date font-mono">{t(project.dateKey)}</span>
                      </div>

                      <div className="work-card__content">
                        <h3 className="work-card__title font-display">{project.title}</h3>
                        <p className="work-card__desc">{t(project.descKey)}</p>
                      </div>

                      <div className="work-card__bottom">
                        <span className="work-card__cta font-mono">{t('view_project')}</span>

                        {/* Geometric Action Button (Site Palette) */}
                        <div className="work-card__arrow-btn" aria-hidden="true">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            {dir === 'rtl' ? (
                              <>
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                              </>
                            ) : (
                              <>
                                <line x1="5" y1="12" x2="19" y2="12" />
                                <polyline points="12 5 19 12 12 19" />
                              </>
                            )}
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: The Parent Object (Browser Mockup Frame) with Live Site */}
                    <div className="work-card__preview">
                      <div className="work-card__browser">
                        {/* Browser Chrome Header */}
                        <div className="work-card__browser-bar">
                          <div className="work-card__browser-dots" aria-hidden="true">
                            <span className="dot dot--red" />
                            <span className="dot dot--yellow" />
                            <span className="dot dot--green" />
                          </div>
                          <div className="work-card__browser-url font-mono">
                            <svg
                              className="work-card__lock-icon"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <span>{project.domain}</span>
                          </div>
                        </div>

                        {/* Viewport Frame with a locally hosted site preview */}
                        <div className="work-card__browser-viewport">
                          <img
                            src={project.image}
                            srcSet={`${project.image.replace(/\.webp$/, '-800.webp')} 800w, ${project.image} 1200w`}
                            sizes="(max-width: 767px) 92vw, 46vw"
                            alt={t(project.altKey)}
                            className="work-card__site-frame work-card__site-shot"
                            width={project.imageWidth ?? 1200}
                            height={project.imageHeight ?? 675}
                            loading={index === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            fetchPriority={index === 0 ? 'high' : 'auto'}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
