import { lazy, Suspense, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ANIMATION_TOKENS } from '../../animations/gsapConfig';
import { useLanguage } from '../../hooks/useLanguage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useNearViewport } from '../../hooks/useNearViewport';
import { useLiteMode } from '../../hooks/usePerformanceMode';
import TechText from '../reactbits/TechText_footer';

import './Footer.css';

// The footer shader is purely decorative; defer its WebGL bundle until the
// footer is close to the viewport.
const AcidSquares = lazy(() => import('../reactbits/AcidSquares'));

const SOCIAL_CHANNELS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/datom01' },
  { name: 'Instagram', href: 'https://www.instagram.com/datom01' },
  { name: 'Facebook', href: 'https://www.facebook.com/datom01/' },
];

function FooterHorizonGrid() {
  const containerRef = useRef(null);
  const liteMode = useLiteMode();
  const nearViewport = useNearViewport(containerRef, '700px 0px');
  const ready = nearViewport && !liteMode;

  return (
    <div
      ref={containerRef}
      className={`footer-horizon${liteMode ? ' footer-horizon--static' : ''}`}
      aria-hidden="true"
    >
      {ready ? (
        <Suspense fallback={null}>
          <AcidSquares
            color="#120f17"
            accentColor="#ffffff"
            secondaryColor="#3b6bff"
            tileSize={1}
            gap={0.12}
            roundness={0.25}
            rotation={35}
            waves={1}
            pulse={1}
            lighting="split"
            tilt={0.7}
            grain={0.12}
            intro
            mouseInteraction
            softness={0.5}
            bulge={0.3}
            gloss={0.6}
            waveScale={1}
            speed={0.6}
            shape="square"
            pulseSpeed={0.45}
            pulseSpacing={1}
            pulseWidth={1}
            pulseOrigin="center"
            brightness={1}
            zoom={1}
            depth={10}
            fade={0}
            opacity={1}
            hoverEffect="press"
            mouseStrength={1}
            mouseRadius={0.35}
            pulseOnClick
            detail="medium"
            lightMode={false}
          />
        </Suspense>
      ) : null}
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
