import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { LanguageToggle } from "../ui/LanguageToggle";
import { AtomLogo } from "../ui/AtomLogo";
import { StaggeredMenu } from "./StaggeredMenu";
import "./Navbar.css";

export function Navbar() {
  const { t, dir } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 40
  );
  const [activeLink, setActiveLink] = useState(null);
  const navRef = useRef(null);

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

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;

    const ids = [
      "approach",
      "capabilities",
      "solutions",
      "work",
      "process",
      "engagement",
      "contact",
    ];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveLink(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !navRef.current) return;

      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        [".navbar__brand", ".navbar__capsule", ".navbar__mobile"],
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

  const navLinks = [
    { link: "#approach", label: t("nav_approach") },
    { link: "#capabilities", label: t("nav_services") },
    { link: "#process", label:  t("nav_process")},
    { link: "#work", label:  t("nav_work")},
  ];

  return (
    <header
      ref={navRef}
      dir={dir}
      className={`navbar ${scrolled ? "navbar--scrolled" : "navbar--hero"}`}
    >
      <div className="navbar__inner site-wrap">
        <a href="#top" className="navbar__brand" dir="ltr" aria-label={t("brand_home")}>
          <span className="navbar__logo-glyph">
            <AtomLogo size={32} />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__logo-name font-display">DATOM</span>
          </span>
        </a>

        {/* Floating Capsule Bar (matches the reference design) */}
        <div className="navbar__capsule">
          <nav className="navbar__nav" aria-label={t("nav_primary")}>
            <ul className="navbar__links" role="list">
              {navLinks.map(({ link, label }) => {
                const isActive = activeLink === link;
                return (
                  <li key={link}>
                    <a
                      href={link}
                      className={`navbar__link ${isActive ? "navbar__link--active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <span className="navbar__capsule-divider" aria-hidden="true" />
          <div className="navbar__capsule-lang">
            <LanguageToggle />
          </div>

          <a href="#contact" className="navbar__capsule-cta">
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
          </a>
        </div>

        {/* Mobile controls */}
        <div className="navbar__mobile">
          <StaggeredMenu
            key={dir}
            items={[...navLinks, { link: "#contact", label: t("nav_contact") }]}
            activeLink={activeLink}
            extraActions={<LanguageToggle />}
            className={reducedMotion ? "staggered-menu--reduced" : ""}
          />
        </div>

        {/* Mobile link row */}
        <nav className="navbar__mobile-nav" aria-label={t("nav_primary")}>
          {navLinks.slice(0, 2).map(({ link, label }) => (
            <a
              key={link}
              href={link}
              className={`navbar__mobile-link ${
                activeLink === link ? "navbar__mobile-link--active" : ""
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
