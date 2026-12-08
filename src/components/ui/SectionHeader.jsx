import "./SectionHeader.css";

/**
 * SectionHeader — Blueprint Terminal style
 * kicker: amber mono uppercase label
 * heading: large display text
 * sub: secondary paragraph (optional)
 * align: "left" (default) | "right"
 */
export function SectionHeader({ kicker, heading, sub, align = "left", className = "" }) {
  return (
    <div className={`sh sh--${align} ${className}`}>
      {kicker && (
        <span className="sh__kicker kicker" aria-hidden="true">
          {kicker}
        </span>
      )}
      <h2 className="sh__heading">{heading}</h2>
      {sub && <p className="sh__sub">{sub}</p>}
    </div>
  );
}
