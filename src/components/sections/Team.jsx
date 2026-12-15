import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useMobileScrollReveal } from '../../hooks/useMobileScrollReveal';
import { BlurInText } from '../ui/BlurInText';
import Lanyard from '../ui/Lanyard';
import { TEAM_MEMBERS, LANYARD_STRAP_IMAGE, getTeamBadgeBack } from '../../data/team';
import './Team.css';

export function Team() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const reducedMotion = useReducedMotion();

  useMobileScrollReveal(sectionRef, '.team-header');

  useGSAP(
    () => {
      if (reducedMotion) return;

      const cards = cardsRef.current.filter(Boolean);
      const media = gsap.matchMedia();

      media.add('(max-width: 899px)', () => {
        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0.5, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.48,
              delay: Math.min(index * 0.04, 0.12),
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
            duration: 0.5,
            stagger: 0.1,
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

  return (
    <section
      ref={sectionRef}
      id="team"
      className="team-section"
      dir={dir}
      aria-labelledby="team-title"
      tabIndex={-1}
    >
      <div className="site-wrap">
        <div className="team-header">
          <div className="team-header__left">
            <h2 id="team-title" className="team-title font-display">
              <BlurInText text={t('team_h')} duration={0.6} stagger={0.05} />
            </h2>
          </div>
          <p className="team-sub font-body">{t('team_sub')}</p>
        </div>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="team-card"
            >
              <div className="team-card__lanyard-wrap">
                <span className="team-card__id font-mono" aria-hidden="true">
                  0{index + 1}
                </span>
                <Lanyard
                  frontImage={member.photo}
                  backImage={getTeamBadgeBack(index)}
                  imageFit="contain"
                  cardColor="#050912"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.38}
                  size={0.64}
                  anchor="center"
                  strapLength={0.26}
                  strapImage={LANYARD_STRAP_IMAGE}
                  strapColor="#132136"
                  strapWidth={0.62}
                  metal="silver"
                  gravity={1}
                  damping={0.55}
                  elasticity={0.45}
                  breeze={0.4}
                  interactive
                  intro={!reducedMotion}
                />
              </div>
              <div className="team-card__info">
                <h3 className="team-card__name font-display">{t(member.nameKey)}</h3>
                <p className="team-card__role font-mono">{t(member.roleKey)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
