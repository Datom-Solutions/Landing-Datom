import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { BlurInText } from '../ui/BlurInText';
import { Link } from '../../router/Router';
import ParticleRays from '../reactbits/startBG';
import './Contact.css';

export function Contact() {
  const { lang, t, dir } = useLanguage();

  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.fromTo(
        '.contact__intro > *',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: ANIMATION_TOKENS.easings.smooth,
          scrollTrigger: {
            trigger: '.contact__intro',
            start: 'top 85%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion, dir], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section section--dark contact"
      dir={dir}
      aria-labelledby="contact-title"
      tabIndex={-1}
    >
      <ParticleRays
        className="contact__background"
        color="#3b82f6"
        particleColor="#06b6d4"
        angle={0}
        spread={1}
        particleCount={16500}
        sparkle={1}
        rippleStrength={1}
        intro
        intensity={1}
        length={0.75}
        originX={0.5}
        rayCount={12}
        particleSize={1}
        speed={1}
        hoverRadius={0.16}
        rippleSpeed={1}
        introDuration={1.6}
        lightMode={false}
      />
      <div className="site-wrap">
        <div className="contact__intro">
          <h2 id="contact-title" className="contact__title font-display">
            <BlurInText text={t('con_h2')} by="words" duration={0.65} stagger={0.045} />
          </h2>
          <p className="contact__intro-text">{t('con_p')}</p>
          <div className="contact__intro-actions">
            <Link to="/start-project" className="contact__start-cta">
              <span>{lang === 'ar' ? 'ابدأ مشروعك' : 'Start a project'}</span>
              <span aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
