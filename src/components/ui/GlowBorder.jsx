import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./GlowBorder.css";

/**
 * GlowBorder — Ballmac UI adapted to the Datom (plain React + CSS) stack.
 * A rotating conic-gradient ring with a soft outer glow. Uses the native Web
 * Animations API (no `motion` dependency) and plain CSS classes (no Tailwind,
 * no `cn` util), so it fits the existing project without new dependencies.
 *
 * Props:
 *  - duration: seconds for one full rotation
 *  - width: border thickness in px
 *  - radius: outer corner radius in px (content radius reduced by width)
 *  - colors: CSS colors for the moving arc
 *  - arc: portion of the ring the arc covers, 0–1 (1 = continuous ring)
 *  - glow: strength of the soft outer glow, 0–1
 *  - contentClassName / className: class names for content and root
 */
const ANGLE = "--glow-border-angle";

let registered = false;
function registerAngle() {
  if (registered) return true;
  if (typeof CSS === "undefined" || !("registerProperty" in CSS)) return false;
  try {
    CSS.registerProperty({
      name: ANGLE,
      syntax: "<angle>",
      inherits: true,
      initialValue: "0deg",
    });
  } catch {
    // Already registered (hot reload / second copy) — still usable.
  }
  registered = true;
  return true;
}

function gradientFor(colors, arc) {
  if (arc >= 1)
    return `conic-gradient(from var(${ANGLE}), ${[...colors, colors[0]].join(", ")})`;
  const span = Math.max(0.05, arc) * 100;
  const step = span / (colors.length + 1);
  const stops = colors.map((c, i) => `${c} ${(step * (i + 1)).toFixed(2)}%`);
  return `conic-gradient(from var(${ANGLE}), transparent 0%, ${stops.join(", ")}, transparent ${span.toFixed(2)}%, transparent 100%)`;
}

const cx = (...classes) => classes.filter(Boolean).join(" ");

export function GlowBorder({
  duration = 4,
  width = 1.5,
  radius = 14,
  colors = ["#00e5a8", "#00d4ff", "#3b86f7", "#873cff", "#ff3d9a"],
  arc = 0.55,
  glow = 0.5,
  contentClassName,
  className,
  style,
  children,
  ...props
}) {
  const rootRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (
      !root ||
      reduceMotion ||
      !registerAngle() ||
      typeof root.animate !== "function"
    )
      return undefined;
    const animation = root.animate(
      [{ [ANGLE]: "0deg" }, { [ANGLE]: "360deg" }],
      {
        duration: duration * 1000,
        iterations: Infinity,
        easing: "linear",
      },
    );
    // Pause while off-screen; browsers already throttle hidden tabs.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) animation.play();
      else animation.pause();
    });
    observer.observe(root);
    return () => {
      observer.disconnect();
      animation.cancel();
    };
  }, [duration, reduceMotion]);

  const background = gradientFor(colors, arc);

  return (
    <div
      ref={rootRef}
      data-slot="glow-border"
      className={cx("glow-border", className)}
      style={
        {
          borderRadius: radius,
          padding: width,
          // Static angle under reduced motion: the arc rests at the top-right.
          [ANGLE]: "40deg",
          ...style,
        }
      }
      {...props}
    >
      {/* Soft glow behind the ring. */}
      {glow > 0 && (
        <span
          aria-hidden="true"
          data-slot="glow-border-glow"
          className="glow-border__glow"
          style={{ background, opacity: glow }}
        />
      )}
      {/* The ring: gradient shows only in the padding around the content. */}
      <span
        aria-hidden="true"
        data-slot="glow-border-ring"
        className="glow-border__ring"
      >
        <span className="glow-border__ring-fill" style={{ background }} />
      </span>
      <div
        data-slot="glow-border-content"
        className={cx("glow-border__content", contentClassName)}
        style={{ borderRadius: Math.max(0, radius - width) }}
      >
        {children}
      </div>
    </div>
  );
}

export default GlowBorder;
