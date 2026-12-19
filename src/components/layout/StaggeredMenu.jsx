import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { gsap, ScrollSmoother } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useIsomorphicLayoutEffect } from "../../hooks/useIsomorphicLayoutEffect";
import {
  WHATSAPP_RAW,
} from "../../data/translations";
import { AtomLogo } from "../ui/AtomLogo";
import { useRouter } from "../../router/useRouter";
import "./StaggeredMenu.css";

/**
 * StaggeredMenu
 * JS/CSS port of the official React Bits Staggered Menu, adapted to Datom.
 * Keeps the signature layered pre-layers, plus-to-close icon, rotating label,
 * and staggered item entrance from the original implementation.
 */
export function StaggeredMenu({
  items = [],
  activeLink = "",
  colors = ["#111b28", "#172434", "#3b86f7"],
  accentColor = "#a8c9ff",
  position = "right",
  displayItemNumbering = true,
  menuButtonColor = "#ffffff",
  openMenuButtonColor = "#ffffff",
  changeMenuColorOnOpen = false,
  extraActions = null,
  className = "",
}) {
  const { t, dir, lang } = useLanguage();
  const { navigate } = useRouter();
  const reducedMotion = useReducedMotion();
  const resolvedPosition = dir === "rtl" ? "left" : position;
  const menuLabel = lang === "ar" ? "القائمة" : "MENU";
  const closeLabel = lang === "ar" ? "إغلاق" : "CLOSE";

  const [open, setOpen] = useState(false);
  const [textLines, setTextLines] = useState([menuLabel, closeLabel]);

  const openRef = useRef(false);
  const panelRef = useRef(null);
  const preLayersRef = useRef(null);
  const preLayerElsRef = useRef([]);
  const plusHRef = useRef(null);
  const plusVRef = useRef(null);
  const iconRef = useRef(null);
  const textInnerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  const openTlRef = useRef(null);
  const closeTweenRef = useRef(null);
  const spinTweenRef = useRef(null);
  const textCycleAnimRef = useRef(null);
  const colorTweenRef = useRef(null);
  const busyRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const textInner = textInnerRef.current;
      if (!panel || !textInner) return;

      let preLayers = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll(".sm-prelayer"));
      }
      preLayerElsRef.current = preLayers;

      const offscreen = resolvedPosition === "left" ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      // Icon morph handled by CSS — no GSAP init needed for plusH/plusV/icon
      gsap.set(textInner, { yPercent: 0 });
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, resolvedPosition]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();
    closeTweenRef.current = null;

    const itemEls = Array.from(panel.querySelectorAll(".sm-panel-itemLabel"));
    const numberEls = Array.from(
      panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item")
    );
    const contactTitle = panel.querySelector(".sm-contact-title");
    const contactLinks = Array.from(panel.querySelectorAll(".sm-contact-link"));

    const offscreen = resolvedPosition === "left" ? -100 : 100;

    if (reducedMotion) {
      gsap.set([panel, ...layers], { xPercent: 0, opacity: 1 });
      gsap.set(itemEls, { yPercent: 0, rotate: 0, opacity: 1 });
      gsap.set(numberEls, { "--sm-num-opacity": 1 });
      gsap.set([contactTitle, ...contactLinks], { opacity: 1, y: 0 });
      return null;
    }

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length) gsap.set(numberEls, { "--sm-num-opacity": 0 });
    if (contactTitle) gsap.set(contactTitle, { opacity: 0 });
    if (contactLinks.length) gsap.set(contactLinks, { y: 22, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layers.forEach((layer, index) => {
      tl.fromTo(
        layer,
        { xPercent: offscreen },
        { xPercent: 0, duration: 0.5, ease: "power4.out" },
        index * 0.07
      );
    });

    const lastLayerTime = layers.length ? (layers.length - 1) * 0.07 : 0;
    const panelInsert = lastLayerTime + (layers.length ? 0.08 : 0);
    const panelDuration = 0.62;

    tl.fromTo(
      panel,
      { xPercent: offscreen },
      { xPercent: 0, duration: panelDuration, ease: "power4.out" },
      panelInsert
    );

    if (itemEls.length) {
      const itemsStart = panelInsert + panelDuration * 0.14;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.95,
          ease: "power4.out",
          stagger: { each: 0.09, from: "start" },
        },
        itemsStart
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            "--sm-num-opacity": 1,
            duration: 0.55,
            ease: "power2.out",
            stagger: { each: 0.07, from: "start" },
          },
          itemsStart + 0.08
        );
      }
    }

    const contactStart = panelInsert + panelDuration * 0.42;
    if (contactTitle) {
      tl.to(contactTitle, { opacity: 1, duration: 0.45, ease: "power2.out" }, contactStart);
    }
    if (contactLinks.length) {
      tl.to(
        contactLinks,
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          stagger: { each: 0.07, from: "start" },
        },
        contactStart + 0.04
      );
    }

    openTlRef.current = tl;
    return tl;
  }, [resolvedPosition, reducedMotion]);

  const playOpen = useCallback(() => {
    if (reducedMotion) {
      buildOpenTimeline();
      busyRef.current = false;
      return;
    }
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback("onComplete", () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline, reducedMotion]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const offscreen = resolvedPosition === "left" ? -100 : 100;
    closeTweenRef.current?.kill();

    if (reducedMotion) {
      gsap.set([...layers, panel], { xPercent: offscreen });
      busyRef.current = false;
      return;
    }

    closeTweenRef.current = gsap.to([...layers, panel], {
      xPercent: offscreen,
      duration: 0.34,
      ease: "power3.in",
      overwrite: "auto",
      onComplete: () => {
        const items = Array.from(panel.querySelectorAll(".sm-panel-itemLabel"));
        if (items.length) gsap.set(items, { yPercent: 140, rotate: 10 });
        const numbers = Array.from(
          panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item")
        );
        if (numbers.length) gsap.set(numbers, { "--sm-num-opacity": 0 });
        const contactTitle = panel.querySelector(".sm-contact-title");
        const contactLinks = Array.from(panel.querySelectorAll(".sm-contact-link"));
        if (contactTitle) gsap.set(contactTitle, { opacity: 0 });
        if (contactLinks.length) gsap.set(contactLinks, { y: 22, opacity: 0 });
        busyRef.current = false;
      },
    });
  }, [resolvedPosition, reducedMotion]);

  const animateIcon = useCallback(
    (opening) => {
      // Icon morph (hamburger ↔ ×) is handled purely via CSS transitions
      // on .sm-icon-line--top / --mid / --bot triggered by [data-open].
      // We keep the ref/callback signature intact so the rest of the toggle
      // flow is undisturbed, but no GSAP animation is needed here.
      void opening;
    },
    []
  );

  const animateColor = useCallback(
    (opening) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      if (reducedMotion) {
        gsap.set(btn, { color: opening ? openMenuButtonColor : menuButtonColor });
        return;
      }
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        colorTweenRef.current = gsap.to(btn, {
          color: opening ? openMenuButtonColor : menuButtonColor,
          delay: 0.16,
          duration: 0.28,
          ease: "power2.out",
        });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor, reducedMotion]
  );

  const animateText = useCallback(
    (opening) => {
      const inner = textInnerRef.current;
      if (!inner) return;
      textCycleAnimRef.current?.kill();

      const current = opening ? menuLabel : closeLabel;
      const target = opening ? closeLabel : menuLabel;
      const cycles = 2;
      const seq = [current];
      let last = current;
      for (let i = 0; i < cycles; i += 1) {
        last = last === menuLabel ? closeLabel : menuLabel;
        seq.push(last);
      }
      if (last !== target) seq.push(target);
      seq.push(target);

      setTextLines(seq);

      if (reducedMotion) {
        gsap.set(inner, { yPercent: 0 });
        return;
      }

      gsap.set(inner, { yPercent: 0 });
      const lineCount = seq.length;
      const finalShift = ((lineCount - 1) / lineCount) * 100;
      textCycleAnimRef.current = gsap.to(inner, {
        yPercent: -finalShift,
        duration: 0.44 + lineCount * 0.06,
        ease: "power4.out",
      });
    },
    [menuLabel, closeLabel, reducedMotion]
  );

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    playClose();
    animateIcon(false);
    animateColor(false);
    animateText(false);
    toggleBtnRef.current?.focus({ preventScroll: true });
  }, [playClose, animateIcon, animateColor, animateText]);

  // Swipe the panel toward its edge to close it.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    let startX = null;

    const onTouchStart = (event) => {
      startX = event.touches[0]?.clientX ?? null;
    };

    const onTouchEnd = (event) => {
      if (startX === null || !openRef.current) return;
      const dx = (event.changedTouches[0]?.clientX ?? startX) - startX;
      const towardEdge = resolvedPosition === "left" ? dx < -60 : dx > 60;
      startX = null;
      if (towardEdge) closeMenu();
    };

    panel.addEventListener("touchstart", onTouchStart, { passive: true });
    panel.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      panel.removeEventListener("touchstart", onTouchStart);
      panel.removeEventListener("touchend", onTouchEnd);
    };
  }, [closeMenu, resolvedPosition]);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);
    if (target) {
      playOpen();
    } else {
      playClose();
    }
    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText]);

  // Lock scroll, trap focus, close on Escape / outside click / resize.
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const smoother = ScrollSmoother.get();
    smoother?.paused(true);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointerDown = (event) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) closeMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      smoother?.paused(false);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, closeMenu]);

  useEffect(
    () => () => {
      closeTweenRef.current?.kill();
      openTlRef.current?.kill();
      spinTweenRef.current?.kill();
      textCycleAnimRef.current?.kill();
      colorTweenRef.current?.kill();
    },
    []
  );

  const handleNavigate = (event, link) => {
    event.preventDefault();
    closeMenu();

    if (link.startsWith("/")) {
      window.requestAnimationFrame(() => navigate(link));
      return;
    }

    window.requestAnimationFrame(() => {
      const target = document.getElementById(link.replace("#", ""));
      if (target) {
        const smoother = ScrollSmoother.get();
        if (smoother) {
          smoother.paused(false);
          smoother.scrollTo(target, !reducedMotion, "top 75px");
        } else {
          target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        }
        target.focus({ preventScroll: true });
      }
    });
  };

  const preLayers = colors.slice(0, 3);
  const whatsappHref = `https://wa.me/${WHATSAPP_RAW}?text=${encodeURIComponent(
    lang === "ar"
      ? "مرحباً داتوم، أود الاستفسار عن بناء نظام تقني لشركتنا."
      : "Hello Datom, I would like to schedule an initial technical briefing."
  )}`;

  return (
    <div
      className={`staggered-menu-wrapper ${className}`}
      style={{ "--sm-accent": accentColor }}
      data-position={resolvedPosition}
      data-open={open || undefined}
      aria-label={t("nav_primary")}
    >
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {preLayers.map((color, index) => (
          <div
            key={index}
            className="sm-prelayer"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      <header className="staggered-menu-header">
        <a
          href="/"
          className="sm-logo"
          dir="ltr"
          onClick={(event) => handleNavigate(event, "/")}
        >
          <AtomLogo size={26} />
          <span className="sm-logo-mark font-display">DATOM</span>
        </a>

        <div className="sm-header-actions">
          <button
            ref={toggleBtnRef}
            className="sm-toggle"
            type="button"
            aria-label={open ? t("close_menu") : t("menu_toggle")}
            aria-expanded={open}
            aria-controls="staggered-menu-panel"
            onClick={toggleMenu}
          >
            {/* Visually-hidden text kept for GSAP cycling animation */}
            <span className="sm-toggle-textWrap" aria-hidden="true">
              <span ref={textInnerRef} className="sm-toggle-textInner">
                {textLines.map((line, index) => (
                  <span className="sm-toggle-line" key={`${line}-${index}`}>
                    {line}
                  </span>
                ))}
              </span>
            </span>
            {/* 3-bar hamburger that morphs to × via CSS */}
            <span ref={iconRef} className="sm-icon" aria-hidden="true">
              <span className="sm-icon-line sm-icon-line--top" />
              <span ref={plusHRef} className="sm-icon-line sm-icon-line--mid" />
              <span ref={plusVRef} className="sm-icon-line sm-icon-line--bot" />
            </span>
          </button>
        </div>
      </header>

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        aria-hidden={!open}
        dir={dir}
      >
        <div className="sm-panel-inner">
          <span className="sm-panel-kicker font-mono">{t("nav_menu_title")}</span>

          <ul
            className="sm-panel-list"
            role="list"
            data-numbering={displayItemNumbering || undefined}
          >
            {items.map((item, index) => {
              const isActive = activeLink === item.link;
              return (
                <li className="sm-panel-itemWrap" key={item.link}>
                  <a
                    className={`sm-panel-item ${
                      isActive ? "sm-panel-item--active" : ""
                    } ${item.variant ? `sm-panel-item--${item.variant}` : ""}`}
                    href={item.link}
                    aria-label={item.label}
                    aria-current={isActive ? "location" : undefined}
                    data-index={index + 1}
                    onClick={(event) => handleNavigate(event, item.link)}
                    tabIndex={open ? 0 : -1}
                  >
                    <span className="sm-panel-itemLabel">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="sm-contact">
            <span className="sm-contact-title font-mono">{t("direct_inquiries")}</span>
            <a
              className="sm-contact-link sm-contact-link--cta"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
            >
              <span>{t("cta_wa")}</span>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M2.5 11.5L11.5 2.5M11.5 2.5H4.5M11.5 2.5V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            {extraActions && <div className="sm-contact-actions">{extraActions}</div>}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default StaggeredMenu;
