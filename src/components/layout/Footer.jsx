import { useRef } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import TechText from '../reactbits/TechText_footer';

import './Footer.css';

const SOCIAL_CHANNELS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/datom01' },
  { name: 'Instagram', href: 'https://www.instagram.com/datom01' },
  { name: 'Facebook', href: 'https://www.facebook.com/datom01/' },
];

function FooterHorizonGrid() {
  return (
    <div className="footer-horizon footer-horizon--static" aria-hidden="true" data-reveal="fade">
      <div className="footer-horizon__glow" />
      <div className="footer-horizon__grid" />
    </div>
  );
}

export function Footer() {
  const { t, dir } = useLanguage();
  const footerRef = useRef(null);

  // Scroll entrances are handled by the CSS data-reveal system.

  return (
    <footer ref={footerRef} className="site-footer" dir={dir} aria-label={t('brand_footer')}>
      {/* Background Glowing Grid Horizon inspired by Digital Metal */}
      <FooterHorizonGrid />

      <div className="site-wrap footer-inner">
        {/* ── TOP SECTION: Mission paragraph (left) + Clean horizontal navigation (right) ── */}
        <div className="footer-top-row" data-reveal style={{ '--reveal-delay': '100ms' }}>
          <div className="footer-mission-col">
            <p className="footer-mission font-body">{t('lede')}</p>
          </div>

          <nav className="footer-nav-row font-mono" aria-label={t('footer_navigation')}>
            <a href="#approach" className="footer-nav-link">
              {t('nav_approach')}
            </a>
            <a href="#work" className="footer-nav-link">
              {t('nav_work')}
            </a>
            <a href="#capabilities" className="footer-nav-link">
              {t('nav_services')}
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
        <div className="footer-heroic-brand" data-reveal style={{ '--reveal-delay': '200ms' }}>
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
            labels={false}
            color="currentColor"
            align="center"
            draggable
            sweep
          />
        </div>

        {/* ── BOTTOM UTILITY BAR: Copyright (left) · Location (center) · Socials & Back-to-top (right) ── */}
        <div
          className="footer-bottom-bar font-mono"
          data-reveal="fade"
          style={{ '--reveal-delay': '300ms' }}
        >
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
