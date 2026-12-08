import "./Button.css";

/**
 * Datom Button — Blueprint Terminal style
 * variant: "primary" | "ghost" | "text"
 * size:    "sm" | "md" | "lg"
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  as: Tag = "button",
  href,
  className = "",
  ...props
}) {
  const El = href ? "a" : Tag;
  return (
    <El
      href={href}
      className={`btn btn--${variant} btn--${size} ${className}`}
      {...props}
    >
      {children}
    </El>
  );
}
