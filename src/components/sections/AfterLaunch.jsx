import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMobileScrollReveal } from '../../hooks/useMobileScrollReveal';
import { BlurInText } from '../ui/BlurInText';
import './AfterLaunch.css';

export function AfterLaunch() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const reducedMotion = useReducedMotion();

  useMobileScrollReveal(sectionRef, '.after-header');

  useGSAP(
    () => {
      if (reducedMotion) return;

      const cards = [card1Ref.current, card2Ref.current].filter(Boolean);
      const media = gsap.matchMedia();

      media.add('(max-width: 899px)', () => {
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0.5, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              delay: index * 0.06,
              ease: 'power2.out',
              scrollTrigger: { trigger: card, start: 'top 88%', once: true, fastScrollEnd: true },
            },
          );
        });
      });

      media.add('(min-width: 900px)', () => {
        gsap.fromTo(
          cards,
          { opacity: 0.5, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  const model1Points = t('c1_points');
  const model2Points = t('c2_points');

  return (
    <section ref={sectionRef} className="after-section" dir={dir} aria-labelledby="after-title">
      <div className="site-wrap">
        <div className="after-header">
          <h2 id="after-title" className="after-title font-display">
            <BlurInText text={t('after_h')} duration={0.6} stagger={0.05} />
          </h2>
          <p className="after-note font-mono">{t('after_note')}</p>
        </div>

        <div className="after-grid">
          {/* Model 01: Handover & Code Sovereignty */}
          <article ref={card1Ref} className="after-card">
            <div className="after-card__top">
              <span className="after-card__badge font-mono">{t('c1_badge')}</span>
            </div>

            <h3 className="after-card__title font-display">{t('c1_h')}</h3>
            <p className="after-card__desc font-body">{t('c1_p')}</p>

            <ul className="after-card__points" role="list">
              {Array.isArray(model1Points) &&
                model1Points.map((point, i) => (
                  <li key={i} className="point-item font-body">
                    <span className="point-check" aria-hidden="true">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
            </ul>
          </article>

          {/* Model 02: Dedicated Continuous Partnership */}
          <article ref={card2Ref} className="after-card after-card--highlighted">
            <div className="after-card__top">
              <span className="after-card__badge after-card__badge--accent font-mono">
                {t('c2_badge')}
              </span>
            </div>

            <h3 className="after-card__title font-display">{t('c2_h')}</h3>
            <p className="after-card__desc font-body">{t('c2_p')}</p>

            <ul className="after-card__points" role="list">
              {Array.isArray(model2Points) &&
                model2Points.map((point, i) => (
                  <li key={i} className="point-item font-body">
                    <span className="point-check point-check--accent" aria-hidden="true">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
