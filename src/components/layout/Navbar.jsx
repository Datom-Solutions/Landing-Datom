import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { LanguageToggle } from "../ui/LanguageToggle";
import { AtomLogo } from "../ui/AtomLogo";
import { StaggeredMenu } from "./StaggeredMenu";
import { Link } from "../../router/Router";
import { useRouter } from "../../router/useRouter";
import "./Navbar.css";

export function Navbar() {
  const { t, dir } = useLanguage();
  const reducedMotion = useReducedMotion();
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 40
  );
  const [hiddenPath, setHiddenPath] = useState(null);
  const hidden = hiddenPath === path;
  const navRef = useRef(null);

  // On internal pages the header retreats on scroll down and returns on scroll up.
  useEffect(() => {
    if (path === "/") return undefined;

    let lastY = window.scrollY;
    const onScroll = () => {
      if (document.querySelector(".staggered-menu-wrapper[data-open]")) return;
      const y = window.scrollY;
      if (y > lastY && y > 80) setHiddenPath(path);
      else if (y < lastY || y < 80) setHiddenPath(null);
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    if (reducedMotion) {
      const onScroll = () => setScrolled(window.scrollY > 40);
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    const trigger = ScrollTrigger.create({
      start: "top -40",
      end: 999999,
      onToggle: (self) => setScrolled(self.isActive),
    });
    return () => trigger.kill();
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion || !navRef.current) return;

      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        [".navbar__brand", ".navbar__capsule"],
        { opacity: 0, y: -90 },
        { opacity: 1, y: 0, duration: 1.15, stagger: 0.16, ease: "power3.out" }
      ).fromTo(
        ".navbar__logo-glyph",
        { opacity: 0, rotate: -25, scale: 0.8 },
        { opacity: 1, rotate: 0, scale: 1, duration: 1.25, ease: "power3.out" },
        "-=0.75"
      );
    },
    { scope: navRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const isLegalPage =
    path === "/privacy-policy" || path === "/terms-and-conditions";

  const navLinks = [
    { link: "/", label: t("nav_home") },
    { link: "/approach", label: t("nav_approach") },
    { link: "/capabilities", label: t("nav_services") },
    { link: "/process", label: t("nav_process") },
    { link: "/work", label: t("nav_work") },
  ];

  return (
    <header
      ref={navRef}
      dir={dir}
      className={`navbar ${scrolled ? "navbar--scrolled" : "navbar--hero"} ${
        path !== "/" ? "navbar--internal" : ""
      } ${isLegalPage ? "navbar--legal" : ""} ${hidden ? "navbar--hidden" : ""}`}
    >
      <div className="navbar__inner site-wrap">
        <Link
          to="/"
          className={`navbar__brand ${path === "/" ? "navbar__brand--active" : ""}`}
          dir="ltr"
          aria-label={t("brand_home")}
          aria-current={path === "/" ? "page" : undefined}
        >
          <span className="navbar__logo-glyph">
            <AtomLogo size={32} />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__logo-name font-display">DATOM</span>
          </span>
        </Link>

        {/* Floating Capsule Bar (matches the reference design) */}
        <div className="navbar__capsule">
          <nav className="navbar__nav" aria-label={t("nav_primary")}>
            <ul className="navbar__links" role="list">
              {navLinks.map(({ link, label }) => {
                const isActive = path === link;
                return (
                  <li key={link}>
                    <Link
                      to={link}
                      className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <span className="navbar__capsule-divider" aria-hidden="true" />
          <div className="navbar__capsule-lang">
            <LanguageToggle />
          </div>

          <Link
            to="/start-project"
            className={`navbar__capsule-cta ${
              path === "/start-project" ? "navbar__capsule-cta--active" : ""
            }`}
          >
            <span>{t("nav_contact")}</span>
            <svg
              width="11"
              height="11"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
            >
              <path
                d={
                  dir === "rtl"
                    ? "M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5"
                    : "M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
                }
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="navbar__mobile">
          <StaggeredMenu
            key={dir}
            items={[
              ...navLinks,
              { link: "/start-project", label: t("nav_contact") },
              { link: "/privacy-policy", label: t("nav_privacy"), variant: "legal" },
              { link: "/terms-and-conditions", label: t("nav_terms"), variant: "legal" },
            ]}
            activeLink={path}
            menuButtonColor={isLegalPage ? "#0b111b" : "#ffffff"}
            openMenuButtonColor={isLegalPage ? "#0b111b" : "#ffffff"}
            extraActions={<LanguageToggle />}
            className={reducedMotion ? "staggered-menu--reduced" : ""}
          />
        </div>

      </div>
    </header>
  );
}
