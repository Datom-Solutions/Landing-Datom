import { useCallback, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "../../animations/gsapConfig";
import { useLanguage } from "../../hooks/useLanguage";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { AtomLogo } from "./AtomLogo";
import "./GlobalMotionPath.css";

/**
 * Ordered page sections matching <main> DOM sequence in App.jsx.
 * Horizontal sweeps cross between consecutive sections through their outer
 * padding corridors so the carrier alternates left <-> right without crossing headlines.
 */
const SECTION_FLOW = [
  { id: "top", entryDesktop: 108, entryMobile: 94, exitDesktop: 32, exitMobile: 16 },
  { id: "approach", entryDesktop: 64, entryMobile: 48, exitDesktop: 76, exitMobile: 48 },
  { id: "capabilities", entryDesktop: 64, entryMobile: 48, exitDesktop: 76, exitMobile: 48 },
  { id: "solutions", entryDesktop: 64, entryMobile: 48, exitDesktop: 76, exitMobile: 48 },
  { id: "process", entryDesktop: 64, entryMobile: 48, exitDesktop: 76, exitMobile: 48 },
  { id: "work", entryDesktop: 30, entryMobile: 20, exitDesktop: 46, exitMobile: 32 },
  { id: "engagement", entryDesktop: 64, entryMobile: 48, exitDesktop: 76, exitMobile: 48 },
  { id: "contact", entryDesktop: 64, entryMobile: 48, exitDesktop: 58, exitMobile: 38 },
];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function roundCoord(value) {
  return Math.round(value * 10) / 10;
}

function buildCurveSegment(p0, p1, type, bow = 0, clampX = (x) => x) {
  const dy = Math.max(1, p1.y - p0.y);

  if (type === "cross") {
    const midY = roundCoord((p0.y + p1.y) * 0.5);
    return {
      d: `M ${p0.x} ${p0.y} C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`,
      cmd: `C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y}`,
      dy,
    };
  }

  const cp1x = roundCoord(clampX(p0.x + bow));
  const cp1y = roundCoord(p0.y + dy * 0.35);
  const cp2x = roundCoord(clampX(p1.x + bow));
  const cp2y = roundCoord(p1.y - dy * 0.35);

  return {
    d: `M ${p0.x} ${p0.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`,
    cmd: `C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`,
    dy,
  };
}

/**
 * Computes responsive left/right SVG waypoints and piecewise Bezier segments
 * in the #smooth-content coordinate space so vertical scroll keeps 1:1 sync.
 */
function buildMotionPlan(containerEl, dir) {
  if (!containerEl) return null;

  const containerRect = containerEl.getBoundingClientRect();
  const width = Math.max(1, Math.round(containerEl.clientWidth || window.innerWidth));
  const height = Math.max(
    1,
    Math.round(containerEl.clientHeight || containerEl.parentElement?.scrollHeight || window.innerHeight * 5)
  );
  const isMobile = width < 768;
  const startOnRight = dir !== "rtl";

  const siteWrap = document.querySelector(".site-wrap");
  const wrapRect = siteWrap ? siteWrap.getBoundingClientRect() : null;
  const relWrapLeft = wrapRect ? wrapRect.left - containerRect.left : 20;
  const relWrapRight = wrapRect ? wrapRect.right - containerRect.left : width - 20;

  let leftX;
  let rightX;

  if (isMobile) {
    leftX = clamp(relWrapLeft + 4, 20, width * 0.25);
    rightX = clamp(relWrapRight - 4, width * 0.75, width - 20);
  } else {
    const leftMargin = relWrapLeft;
    const rightMargin = width - relWrapRight;
    leftX = leftMargin >= 44 ? Math.max(26, relWrapLeft - 22) : Math.max(20, relWrapLeft - 14);
    rightX = rightMargin >= 44 ? Math.min(width - 26, relWrapRight + 22) : Math.min(width - 20, relWrapRight + 14);
  }

  leftX = roundCoord(leftX);
  rightX = roundCoord(rightX);

  const clampSafeX = (x) => clamp(x, 18, width - 18);

  const sectionEntries = SECTION_FLOW.map((def, idx) => {
    const el = document.getElementById(def.id);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.height < 40) return null;

    const relTop = rect.top - containerRect.top;
    const relBottom = rect.bottom - containerRect.top;
    const entryInset = isMobile ? def.entryMobile : def.entryDesktop;
    const exitInset = isMobile ? def.exitMobile : def.exitDesktop;

    return {
      def,
      idx,
      relTop,
      relBottom,
      height: rect.height,
      entryInset,
      exitInset,
    };
  }).filter(Boolean);

  if (sectionEntries.length < 2) return null;

  const segments = [];
  let prevPoint = null;
  let lastSide = startOnRight ? "right" : "left";

  sectionEntries.forEach((item, index) => {
    const isRight = index % 2 === 0 ? startOnRight : !startOnRight;
    const side = isRight ? "right" : "left";
    const x = isRight ? rightX : leftX;

    let entryY =
      index === 0
        ? item.relTop + clamp(item.height * 0.14, isMobile ? 88 : 96, isMobile ? 112 : 126)
        : item.relTop + Math.min(item.entryInset, Math.max(16, item.height * 0.18));

    if (prevPoint) {
      entryY = Math.max(prevPoint.y + 18, entryY);
    }

    const exitY = Math.max(
      entryY + 24,
      item.relBottom - Math.min(item.exitInset, Math.max(16, item.height * 0.18))
    );

    const entryPoint = { x, y: roundCoord(entryY) };
    const exitPoint = { x, y: roundCoord(exitY) };

    if (prevPoint) {
      segments.push(buildCurveSegment(prevPoint, entryPoint, "cross", 0, clampSafeX));
    }

    const bow = isMobile ? 0 : side === "right" ? 5 : -5;
    segments.push(buildCurveSegment(entryPoint, exitPoint, "rail", bow, clampSafeX));

    prevPoint = exitPoint;
    lastSide = side;
  });

  // Final horizontal sweep onto the footer upper horizon
  const footerEl = document.querySelector(".site-footer");
  if (footerEl && prevPoint) {
    const footerRect = footerEl.getBoundingClientRect();
    const footerTop = footerRect.top - containerRect.top;
    const finalSideRight = lastSide !== "right";
    const finalX = finalSideRight ? rightX : leftX;
    const finalY = roundCoord(
      Math.max(prevPoint.y + 24, footerTop + (isMobile ? 36 : 54))
    );

    if (finalY < height) {
      segments.push(
        buildCurveSegment(prevPoint, { x: finalX, y: finalY }, "cross", 0, clampSafeX)
      );
    }
  }

  if (!segments.length) return null;

  const firstCoords = segments[0].d.match(/^M\s+([-\d.]+)\s+([-\d.]+)/);
  const start = firstCoords
    ? { x: Number(firstCoords[1]), y: Number(firstCoords[2]) }
    : { x: rightX, y: 100 };

  const fullPathD = `M ${start.x} ${start.y} ${segments.map((s) => s.cmd).join(" ")}`;
  const signature = `${width}x${height}|${dir}|${fullPathD}`;

  return {
    width,
    height,
    start,
    segments,
    fullPathD,
    signature,
  };
}

/**
 * GlobalMotionPath
 *
 * Persistent Datom brand carrier animated along an invisible SVG MotionPath.
 * Sweeps horizontally left <-> right through inter-section corridors while
 * gliding vertically down alternate page margins synchronized with ScrollTrigger.
 */
export function GlobalMotionPath() {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const carrierRef = useRef(null);
  const lastSignatureRef = useRef("");

  const { dir } = useLanguage();
  const reducedMotion = useReducedMotion();
  const [plan, setPlan] = useState(null);

  const syncPlan = useCallback(() => {
    if (typeof window === "undefined" || reducedMotion) return;
    const containerEl = containerRef.current;
    if (!containerEl) return;

    const nextPlan = buildMotionPlan(containerEl, dir);
    if (!nextPlan || nextPlan.signature === lastSignatureRef.current) return;

    lastSignatureRef.current = nextPlan.signature;
    setPlan(nextPlan);
  }, [dir, reducedMotion]);

  // Measure layout initially, on viewport resize, and after font load.
  // Avoid attaching to ScrollTrigger.refresh or contentRoot ResizeObserver to prevent scroll-jump loops.
  useEffect(() => {
    if (reducedMotion) return undefined;

    let rafId = requestAnimationFrame(syncPlan);
    const scheduleSync = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncPlan);
    };

    window.addEventListener("resize", scheduleSync);

    let fontsActive = true;
    document.fonts?.ready?.then(() => {
      if (fontsActive) scheduleSync();
    });

    const settleTimer = setTimeout(scheduleSync, 450);

    return () => {
      fontsActive = false;
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [syncPlan, reducedMotion]);

  useGSAP(
    () => {
      if (
        reducedMotion ||
        !containerRef.current ||
        !carrierRef.current ||
        !plan?.segments?.length
      ) {
        return;
      }

      const container = containerRef.current;
      const carrier = carrierRef.current;

      gsap.set(carrier, {
        x: plan.start.x,
        y: plan.start.y,
        xPercent: -50,
        yPercent: -50,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      plan.segments.forEach((seg) => {
        tl.to(carrier, {
          motionPath: {
            path: seg.d,
          },
          duration: seg.dy,
          ease: "none",
        });
      });
    },
    {
      scope: containerRef,
      dependencies: [plan, reducedMotion],
      revertOnUpdate: true,
    }
  );

  if (reducedMotion) return null;

  return (
    <div
      ref={containerRef}
      className="global-motion-path-container"
      aria-hidden="true"
    >
      {/* Invisible SVG geometry used exclusively for path topology */}
      <svg
        className="global-motion-path-svg"
        width={plan?.width || "100%"}
        height={plan?.height || "100%"}
        viewBox={plan ? `0 0 ${plan.width} ${plan.height}` : undefined}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {plan?.fullPathD && (
          <path
            ref={pathRef}
            d={plan.fullPathD}
            fill="none"
            stroke="none"
            pointerEvents="none"
          />
        )}
      </svg>

      {/* Persistent Datom Logo */}
      <div
        ref={carrierRef}
        className="motion-logo-carrier"
        aria-label="Datom Digital Carrier"
      >
        <div className="motion-logo-carrier__halo" />

        <div className="motion-logo-carrier__badge">
          <AtomLogo size={24} />
        </div>
      </div>
    </div>
  );
}
