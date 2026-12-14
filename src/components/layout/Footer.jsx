import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import TechText from '../reactbits/TechText_footer';

import './Footer.css';

const SOCIAL_CHANNELS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/datom01' },
  { name: 'Instagram', href: 'https://www.instagram.com/datom01' },
  { name: 'Facebook', href: 'https://www.facebook.com/datom01/' },
];

function FooterHorizonGrid() {
  return (
    <div className="footer-horizon footer-horizon--static" aria-hidden="true">
      <div className="footer-horizon__glow" />
      <div className="footer-horizon__grid" />
    </div>
  );
}

export function Footer() {
  const { t, dir } = useLanguage();
  const footerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !footerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      tl.fromTo(
        '.footer-horizon',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.1,
          ease: ANIMATION_TOKENS.easings.smooth,
        },
      )
        .fromTo(
          '.footer-top-row',
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: ANIMATION_TOKENS.easings.precision,
          },
          '-=0.7',
        )
        .fromTo(
          '.footer-heroic-brand',
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: ANIMATION_TOKENS.easings.precision,
          },
          '-=0.5',
        )
        .fromTo(
          '.footer-bottom-bar',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.4',
        );
    },
    { scope: footerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <footer ref={footerRef} className="site-footer" dir={dir} aria-label={t('brand_footer')}>
      {/* Background Glowing Grid Horizon inspired by Digital Metal */}
      <FooterHorizonGrid />

      <div className="site-wrap footer-inner">
        {/* ── TOP SECTION: Mission paragraph (left) + Clean horizontal navigation (right) ── */}
        <div className="footer-top-row">
          <div className="footer-mission-col">
            <p className="footer-mission font-body">{t('lede')}</p>
          </div>

          <nav className="footer-nav-row font-mono" aria-label={t('footer_navigation')}>
            <a href="#approach" className="footer-nav-link">
              {t('nav_approach')}
            </a>
            <a href="#capabilities" className="footer-nav-link">
              {t('nav_services')}
            </a>
            <a href="#work" className="footer-nav-link">
              {t('nav_work')}
            </a>
            <a href="#process" className="footer-nav-link">
              {t('nav_process')}
            </a>
            <a href="#contact" className="footer-nav-link footer-nav-link--accent">
              {t('nav_contact')}
            </a>
          </nav>
        </div>

        {/* ── CENTER SECTION: Giant heroic brand lockup (Atom Logo + DATOM) ── */}
        <div className="footer-heroic-brand">
          <TechText
            text="Datom"
            fontWeight={600}
            fontSize={750}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick={false}
            guides={false}
            fontFamily=""
            letterSpacing={-0.05}
            accentColor="currentColor"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.4}
            selection
            labels
            color="currentColor"
            align="center"
            draggable
            sweep
          />
        </div>

        {/* ── BOTTOM UTILITY BAR: Copyright (left) · Location (center) · Socials & Back-to-top (right) ── */}
        <div className="footer-bottom-bar font-mono">
          <span className="footer-bottom-copy">{t('foot_copy')}</span>

          <span className="footer-bottom-location">{t('r_where_v')}</span>

          <div className="footer-bottom-meta">
            <div className="footer-bottom-legal">
              <a className="footer-social-link" href="/privacy.html">
                {t('footer_privacy')}
              </a>
              <a className="footer-social-link" href="/terms.html">
                {t('footer_terms')}
              </a>
            </div>
            <div className="footer-bottom-socials">
              {SOCIAL_CHANNELS.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={`${name} — ${t('external_new_tab')}`}
                >
                  {name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
