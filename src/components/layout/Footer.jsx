import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ANIMATION_TOKENS } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useLowPowerDevice } from "../../hooks/useLowPowerDevice";
import { Link } from "../../router/Router";

import "./Footer.css";

// Decorative WebGL is deferred until the footer approaches the viewport.
const AcidSquares = lazy(() => import("../reactbits/AcidSquares"));
const TechText = lazy(() => import("../reactbits/TechText_footer"));

const SOCIAL_CHANNELS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/datom01" },
  { name: "Instagram", href: "https://www.instagram.com/datom01" },
  { name: "Facebook", href: "https://www.facebook.com/datom01/" },
];

function FooterHorizonGrid({ lowPower, active }) {
  return (
    <div className="footer-horizon" aria-hidden="true">
      {active && (
      <Suspense fallback={null}>
      <AcidSquares
        detail={lowPower ? "low" : "medium"}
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
        lightMode={false}
      />
      </Suspense>
      )}
    </div>
  );
}

export function Footer() {
  const { t, dir, lang } = useLanguage();
  const footerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const lowPower = useLowPowerDevice();
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    const node = footerRef.current;
    if (!node || !("IntersectionObserver" in window)) {
      setWebglActive(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setWebglActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !footerRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.fromTo(
        ".footer-horizon",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.1,
          ease: ANIMATION_TOKENS.easings.smooth,
        },
      )
        .fromTo(
          ".footer-top-row",
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: ANIMATION_TOKENS.easings.precision,
          },
          "-=0.7",
        )
        .fromTo(
          ".footer-heroic-brand",
          { opacity: 0, y: 40, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: ANIMATION_TOKENS.easings.precision,
          },
          "-=0.5",
        )
        .fromTo(
          ".footer-bottom-bar",
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.4",
        );
    },
    { scope: footerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <footer
      ref={footerRef}
      className="site-footer"
      dir={dir}
      aria-label={t("brand_footer")}
    >
      {/* Background Glowing Grid Horizon inspired by Digital Metal */}
      <FooterHorizonGrid lowPower={lowPower} active={webglActive} />

      <div className="site-wrap footer-inner">
        {/* ── TOP SECTION: Mission paragraph (left) + Clean horizontal navigation (right) ── */}
        <div className="footer-top-row">
          <div className="footer-mission-col">
            <p className="footer-mission font-body">{t("lede")}</p>
          </div>

          <nav
            className="footer-nav-row font-mono"
            aria-label={t("footer_navigation")}
          >
            <Link to="/approach" className="footer-nav-link">
              {t("nav_approach")}
            </Link>
            <Link to="/capabilities" className="footer-nav-link">
              {t("nav_services")}
            </Link>
            <Link to="/work" className="footer-nav-link">
              {t("nav_work")}
            </Link>
            <Link to="/process" className="footer-nav-link">
              {t("nav_process")}
            </Link>
            <Link to="/privacy-policy" className="footer-nav-link">
              {t("nav_privacy")}
            </Link>
            <Link to="/terms-and-conditions" className="footer-nav-link">
              {t("nav_terms")}
            </Link>
            <Link
              to="/start-project"
              className="footer-nav-link footer-nav-link--accent"
            >
              {t("nav_contact")}
            </Link>
          </nav>
        </div>

        {/* ── CENTER SECTION: Giant heroic brand lockup (Atom Logo + DATOM) ── */}
        <div className="footer-heroic-brand">
            {webglActive && (
            <Suspense fallback={<span className="footer-wordmark-fallback font-display">Datom</span>}>
            <TechText
              text="Datom"
              fontWeight={600}
              fontSize={560}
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
            </Suspense>
            )}
        </div>

        {/* ── BOTTOM UTILITY BAR: Copyright (left) · Location (center) · Socials & Back-to-top (right) ── */}
        <div className="footer-bottom-bar font-mono">
          <span className="footer-bottom-copy">
            {lang === "ar"
              ? `© ${new Date().getFullYear()} داتوم. جميع الحقوق محفوظة.`
              : `© ${new Date().getFullYear()} Datom. All rights reserved.`}
          </span>

          <span className="footer-bottom-location">{t("r_where_v")}</span>

          <div className="footer-bottom-meta">
            <div className="footer-bottom-socials">
              {SOCIAL_CHANNELS.map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={`${name} — ${t("external_new_tab")}`}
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
