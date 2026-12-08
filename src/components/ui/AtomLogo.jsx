import './AtomLogo.css';

/**
 * Brand mark — uses the supplied Datom logo artwork.
 * The wordmark is rendered separately so this remains decorative.
 */
export function AtomLogo({ size = 36, animated = false, className = '' }) {
  return (
    <span
      className={`brand-logo ${animated ? 'brand-logo--animated' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img src="/brand/datom-logo-128.png" width={size} height={size} alt="" decoding="async" />
    </span>
  );
}
