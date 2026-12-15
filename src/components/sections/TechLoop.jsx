import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './TechLoop.css';

const TECH_ITEMS = [
  { id: 'tech-1', label: 'Python' },
  { id: 'tech-2', label: 'React' },
  { id: 'tech-3', label: 'GSAP' },
  { id: 'tech-4', label: 'PostgreSQL' },
  { id: 'tech-5', label: 'Redis' },
  { id: 'tech-6', label: 'Docker + Linux' },
  { id: 'tech-7', label: 'Performance Budgets' },
  { id: 'tech-8', label: 'Client-Owned Code' },
  { id: 'tech-9', label: 'Arabic + English' },
  { id: 'tech-10', label: 'Reliable Deployments' },
];

export function TechLoop() {
  const { t, dir } = useLanguage();
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;
      const cards = containerRef.current.querySelectorAll('.tech-loop__card');
      gsap.fromTo(
        cards,
        { opacity: 0.5, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.035,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        },
      );
    },
    { scope: containerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <section
      ref={containerRef}
      className="tech-loop-section"
      dir={dir}
      aria-labelledby="tech-title"
    >
      <div className="site-wrap">
        <h2 id="tech-title" className="tech-loop__title font-display">
          {t('tech_h')}
        </h2>
        <p className="tech-loop__sub font-body">{t('tech_sub')}</p>

        <div className="tech-loop__row">
          {TECH_ITEMS.map((item) => (
            <div key={item.id} className="tech-loop__card">
              <span className="tech-loop__card-name font-display">{item.label}</span>
            </div>
          ))}
        </div>

        <ul className="sr-only" aria-label={t('tech_stack_label')}>
          {TECH_ITEMS.map((item) => (
            <li key={item.id}>{item.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
