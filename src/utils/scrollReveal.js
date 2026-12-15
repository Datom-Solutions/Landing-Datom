/**
 * Premium scroll reveal runner.
 *
 * Pairs with the `[data-reveal]` CSS in `src/styles/global.css`:
 * elements start hidden before first paint (scripting-only), this
 * observer adds `.is-revealed` just before they enter the viewport so
 * the 950ms ease-out transition is already underway when they appear
 * (no pop/flicker), then removes the attribute once settled so the
 * element's own hover/GSAP transforms are no longer transition-lagged.
 *
 * Stagger via the `--reveal-delay` custom property, e.g.
 * `style={{ '--reveal-delay': `${index * 90}ms` }}`.
 */

const SETTLE_MS = 1400;

export function initScrollReveal() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};

  const revealAll = () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('is-revealed');
      window.setTimeout(() => el.removeAttribute('data-reveal'), SETTLE_MS);
    });
  };

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealAll();
    return () => {};
  }

  const settle = (el) => {
    window.setTimeout(() => {
      el.removeAttribute('data-reveal');
      el.classList.remove('is-revealed');
    }, SETTLE_MS);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add('is-revealed');
        settle(el);
      }
    },
    // Fire a touch early so the rise/de-blur is mid-flight on entry.
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

  // Synchronous pass for whatever is already in the viewport (the hero
  // on first load): don't wait for the observer's async callback, or
  // the first paint of the React tree sits blank until it fires.
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      observer.unobserve(el);
      el.classList.add('is-revealed');
      settle(el);
    }
  });

  // Safety net: if anything in (or near) the viewport is still hidden
  // after a few seconds (e.g. anchor jump before init), reveal it.
  const safety = window.setTimeout(() => {
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('is-revealed');
        settle(el);
      }
    });
  }, 4000);

  return () => {
    observer.disconnect();
    window.clearTimeout(safety);
  };
}
