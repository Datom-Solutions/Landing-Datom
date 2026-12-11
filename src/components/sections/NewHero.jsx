import { useLayoutEffect, useRef, useState } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import { HeroBackdrop } from "../ui/HeroBackdrop";
import { ShuffleText } from "../ui/ShuffleText";
import "./NewHero.css";

const HERO_SHUFFLE_LINES_EN = [
  "that fits your business.",
  "built to last.",
  "you actually own.",
  "that grows with you.",
];

const HERO_SHUFFLE_LINES_AR = [
  "في الصميم.",
  "ببنية متينة.",
  "جاهزة للنمو.",
  "في كل نظام.",
];

const ARABIC_SHUFFLE_CHARS = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/**
 * Generates an exact 1:1 CSS-pixel SVG outline path for the hero panel
 * with inward rounded corner cutouts around the Logo (top-start),
 * Navigation bar (top-end), and primary CTA (bottom-end).
 */
function buildHeroShapePath({
  width,
  height,
  outerRadius,
  notchRadius,
  topLeft,
  topRight,
  bottomLeft,
  bottomRight,
}) {
  const w = Math.max(240, Math.round(width));
  const h = Math.max(240, Math.round(height));
  const R = clamp(Math.round(outerRadius), 12, Math.floor(Math.min(w, h) * 0.18));

  const fitRadius = (cutW, cutH) =>
    clamp(
      Math.round(notchRadius),
      8,
      Math.floor(Math.min(cutW / 2.25, cutH / 2.15))
    );

  // Determine whether top-left and top-right notches leave a clean center crown
  const maxCrownRadius = Math.max(8, Math.round(notchRadius));
  const topRemaining = w - topLeft.w - topRight.w;
  const splitTop =
    topLeft.w > 0 &&
    topRight.w > 0 &&
    topRemaining >= maxCrownRadius * 2 + 24;

  // Enforce safe vertical clearance between top shelves and bottom shelves
  const maxTopH = Math.floor(h * 0.32);
  const maxBotH = Math.floor(h * 0.3);

  const tl = {
    w: clamp(Math.round(topLeft.w), 0, Math.floor(w * 0.75)),
    h: clamp(Math.round(topLeft.h), 0, maxTopH),
  };
  const tr = {
    w: clamp(Math.round(topRight.w), 0, Math.floor(w * 0.75)),
    h: clamp(Math.round(topRight.h), 0, maxTopH),
  };
  const br = {
    w: clamp(Math.round(bottomRight.w), 0, Math.floor(w * 0.8)),
    h: clamp(Math.round(bottomRight.h), 0, maxBotH),
  };
  const bl = {
    w: clamp(Math.round(bottomLeft.w), 0, Math.floor(w * 0.8)),
    h: clamp(Math.round(bottomLeft.h), 0, maxBotH),
  };

  const parts = [];

  // ── Top Edge (unified shelf on ultra-narrow viewports, or twin corner notches) ──
  if (splitTop && tl.h > 20 && tr.h > 20) {
    const rTL = fitRadius(tl.w, tl.h);
    const rTR = fitRadius(tr.w, tr.h);
    parts.push(`M 0 ${tl.h + rTL}`);
    parts.push(`A ${rTL} ${rTL} 0 0 1 ${rTL} ${tl.h}`);
    parts.push(`H ${tl.w - rTL}`);
    parts.push(`A ${rTL} ${rTL} 0 0 0 ${tl.w} ${tl.h - rTL}`);
    parts.push(`V ${rTL}`);
    parts.push(`A ${rTL} ${rTL} 0 0 1 ${tl.w + rTL} 0`);
    parts.push(`H ${w - tr.w - rTR}`);
    parts.push(`A ${rTR} ${rTR} 0 0 1 ${w - tr.w} ${rTR}`);
    parts.push(`V ${tr.h - rTR}`);
    parts.push(`A ${rTR} ${rTR} 0 0 0 ${w - tr.w + rTR} ${tr.h}`);
    parts.push(`H ${w - rTR}`);
    parts.push(`A ${rTR} ${rTR} 0 0 1 ${w} ${tr.h + rTR}`);
  } else {
    const unifiedTop = Math.max(tl.h, tr.h);
    parts.push(`M 0 ${unifiedTop + R}`);
    parts.push(`A ${R} ${R} 0 0 1 ${R} ${unifiedTop}`);
    parts.push(`H ${w - R}`);
    parts.push(`A ${R} ${R} 0 0 1 ${w} ${unifiedTop + R}`);
  }

  // ── Bottom-Right Corner ──
  if (br.w > 40 && br.h > 24 && bl.w === 0) {
    const rBR = fitRadius(br.w, br.h);
    parts.push(`V ${h - br.h - rBR}`);
    parts.push(`A ${rBR} ${rBR} 0 0 1 ${w - rBR} ${h - br.h}`);
    parts.push(`H ${w - br.w + rBR}`);
    parts.push(`A ${rBR} ${rBR} 0 0 0 ${w - br.w} ${h - br.h + rBR}`);
    parts.push(`V ${h - rBR}`);
    parts.push(`A ${rBR} ${rBR} 0 0 1 ${w - br.w - rBR} ${h}`);
  } else {
    parts.push(`V ${h - R}`);
    parts.push(`A ${R} ${R} 0 0 1 ${w - R} ${h}`);
  }

  // ── Bottom-Left Corner ──
  if (bl.w > 40 && bl.h > 24 && br.w === 0) {
    const rBL = fitRadius(bl.w, bl.h);
    parts.push(`H ${bl.w + rBL}`);
    parts.push(`A ${rBL} ${rBL} 0 0 1 ${bl.w} ${h - rBL}`);
    parts.push(`V ${h - bl.h + rBL}`);
    parts.push(`A ${rBL} ${rBL} 0 0 0 ${bl.w - rBL} ${h - bl.h}`);
    parts.push(`H ${rBL}`);
    parts.push(`A ${rBL} ${rBL} 0 0 1 0 ${h - bl.h - rBL}`);
  } else {
    parts.push(`H ${R}`);
    parts.push(`A ${R} ${R} 0 0 1 0 ${h - R}`);
  }

  parts.push("Z");
  return parts.join(" ");
}

const DEFAULT_SHAPE = {
  width: 1404,
  height: 764,
  outerRadius: 28,
  notchRadius: 22,
  topLeft: { w: 204, h: 66 },
  topRight: { w: 620, h: 66 },
  bottomLeft: { w: 0, h: 0 },
  bottomRight: { w: 230, h: 66 },
};

export function NewHero() {
  const { t, dir } = useLanguage();
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const [geom, setGeom] = useState(DEFAULT_SHAPE);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame || typeof window === "undefined") return undefined;

    const measure = () => {
      const fRect = frame.getBoundingClientRect();
      const width = Math.round(fRect.width);
      const height = Math.round(fRect.height);
      if (width < 120 || height < 120) return;

      const isMobile = width < 768;
      const outerRadius = isMobile ? 18 : 28;
      const notchRadius = isMobile ? 16 : 22;

      const sStyle = window.getComputedStyle(section);
      const frameTopFromViewport = parseFloat(sStyle.paddingTop) || 0;

      // Measure Logo and Navbar Capsule/Mobile actions directly from the fixed Navbar
      const brandEl = document.querySelector(".navbar__brand");
      const capsuleEl = document.querySelector(".navbar__capsule");
      const mobileActionsEl = document.querySelector(".sm-header-actions");
      const capsuleVisible =
        capsuleEl && window.getComputedStyle(capsuleEl).display !== "none";
      const navEl = capsuleVisible ? capsuleEl : mobileActionsEl;

      const padX = isMobile ? 14 : 24;
      const padY = isMobile ? 10 : 12;

      // Top cutout height uses fixed navbar coordinates so vertical scroll never shifts it
      const brandRect = brandEl?.getBoundingClientRect();
      const navRect = navEl?.getBoundingClientRect();
      const navBottom = Math.max(
        brandRect?.bottom ?? 54,
        navRect?.bottom ?? 60,
        58
      );
      const sharedTopH = clamp(
        Math.ceil(navBottom - frameTopFromViewport + padY),
        48,
        88
      );

      let topLeft = { w: isMobile ? 136 : 196, h: sharedTopH };
      let topRight = {
        w: isMobile ? 136 : 600,
        h: sharedTopH,
      };

      // Assign left & right cutouts from actual horizontal DOM coordinates (handles LTR & RTL)
      if (brandRect) {
        const brandCenter = brandRect.left + brandRect.width / 2;
        const frameCenter = fRect.left + fRect.width / 2;
        if (brandCenter < frameCenter) {
          topLeft = {
            w: Math.ceil(brandRect.right - fRect.left + padX),
            h: sharedTopH,
          };
        } else {
          topRight = {
            w: Math.ceil(fRect.right - brandRect.left + padX),
            h: sharedTopH,
          };
        }
      }

      if (navRect && navRect.width > 0) {
        const navCenter = navRect.left + navRect.width / 2;
        const frameCenter = fRect.left + fRect.width / 2;
        if (navCenter >= frameCenter) {
          topRight = {
            w: Math.ceil(fRect.right - navRect.left + padX),
            h: sharedTopH,
          };
        } else {
          topLeft = {
            w: Math.ceil(navRect.right - fRect.left + padX),
            h: sharedTopH,
          };
        }
      }

      const bottomLeft = { w: 0, h: 0 };
      const bottomRight = { w: 0, h: 0 };

      setGeom({
        width,
        height,
        outerRadius,
        notchRadius,
        topLeft,
        topRight,
        bottomLeft,
        bottomRight,
      });
    };

    measure();

    let active = true;
    document.fonts?.ready?.then(() => {
      if (active) measure();
    });

    const ro = new ResizeObserver(measure);
    ro.observe(frame);

    const navInner = document.querySelector(".navbar__inner");
    if (navInner) ro.observe(navInner);

    window.addEventListener("resize", measure, { passive: true });
    return () => {
      active = false;
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [dir]);

  const pathD = buildHeroShapePath(geom);
  const topSafe = Math.max(geom.topLeft.h, geom.topRight.h);
  const bottomSafe = Math.max(geom.bottomLeft.h, geom.bottomRight.h);

  const arrowPath =
    dir === "rtl"
      ? "M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5"
      : "M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5";

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero new-hero section--dark"
      dir={dir}
      aria-labelledby="new-hero-title"
      tabIndex={-1}
    >
      <div
        ref={frameRef}
        className="new-hero__frame"
        style={{
          "--cut-top": `${topSafe}px`,
          "--cut-bottom": `${bottomSafe}px`,
        }}
      >
        {/* Custom Viewport-Sized Sculpted SVG Frame */}
        <HeroBackdrop pathD={pathD} width={geom.width} height={geom.height} />

        {/* Note: Persistent <Navbar /> renders fixed at top in App.jsx; top corners clear its Logo and Nav bar */}

        {/* Hero Content inside safe zone */}
        <div className="hero__content">
          <div className="new-hero__copy">
            <h1 id="new-hero-title" className="new-hero__title font-display">
              <span className="new-hero__line new-hero__line--first">
                {t("h1_a")}
              </span>
              <span className="new-hero__line new-hero__line--second">
                <ShuffleText
                  texts={dir === "rtl" ? HERO_SHUFFLE_LINES_AR : HERO_SHUFFLE_LINES_EN}
                  chars={dir === "rtl" ? ARABIC_SHUFFLE_CHARS : undefined}
                  delay={3400}
                />
              </span>
            </h1>

            <p className="new-hero__lede font-body">{t("lede")}</p>

            <div className="new-hero__proof" aria-label={t("proof_preview_label")}>
              <div className="new-hero__proof-item">
                <span className="new-hero__proof-value font-mono">
                  {t("proof_preview_value")}
                </span>
                <span className="new-hero__proof-label font-mono">
                  {t("proof_preview_label")}
                </span>
              </div>
              <div className="new-hero__proof-item">
                <span className="new-hero__proof-value font-mono">
                  {t("proof_scope_value")}
                </span>
                <span className="new-hero__proof-label font-mono">
                  {t("proof_scope_label")}
                </span>
              </div>
            </div>

            <div className="new-hero__actions">
              <a href="#capabilities" className="new-hero__explore font-mono">
                <span>{t("cta_work")}</span>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 14 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d={arrowPath}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#contact" className="new-hero__cta-link">
                <svg
                  className="new-hero__cta-spark"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3Z" />
                  <path d="M19 15l0.7 2.3L22 18l-2.3 0.7L19 21l-0.7-2.3L16 18l2.3-0.7L19 15Z" />
                </svg>
                <span>{t("cta_start")}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
