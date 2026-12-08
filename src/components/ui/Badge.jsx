import "./Badge.css";

/**
 * Badge — Blueprint Terminal style
 * variant: "success" | "warning" | "error" | "neutral" | "cyan"
 */
export function Badge({ children, variant = "neutral", dot = false, className = "" }) {
  return (
    <span className={`badge badge--${variant} ${className}`}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
