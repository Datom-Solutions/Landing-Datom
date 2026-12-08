import { useMemo } from "react";
import "./AntiGravityText.css";

/**
 * AntiGravityText
 * Harmonic zero-gravity levitation animation for typography.
 * Characters float with weightless undulating vertical wave offsets and subtle kinetic tilt,
 * remaining fully visible, crisp, and readable at all times.
 */
export function AntiGravityText({
  text = "",
  children,
  className = "",
  stagger = 0.12,
  duration = 3.6,
  delay = 0,
  tag: Tag = "span",
  ariaLabel,
}) {
  const content = text || (typeof children === "string" ? children : "DATOM");

  const characters = useMemo(() => {
    return content.split("").map((char, index) => ({
      char: char === " " ? "\u00A0" : char,
      delay: delay + index * stagger,
    }));
  }, [content, stagger, delay]);

  return (
    <Tag
      className={`antigravity-wrap ${className}`}
      aria-label={ariaLabel || content}
    >
      <span className="sr-only">{content}</span>
      <span className="antigravity-visual" aria-hidden="true">
        {characters.map((item, index) => (
          <span
            key={index}
            className="antigravity-char"
            style={{
              animationDelay: `${item.delay}s`,
              animationDuration: `${duration}s`,
            }}
          >
            {item.char}
          </span>
        ))}
      </span>
    </Tag>
  );
}
