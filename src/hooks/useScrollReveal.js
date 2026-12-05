import { useEffect } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * useScrollReveal
 * Implements the lightweight IntersectionObserver scroll reveal system
 * specified in DATOM-DESIGN-SYSTEM.md Section 9.
 *
 * - Progressive: content is visible by default before JS / if observer fails
 * - Triggered once per element (unobserved on entry)
 * - Respects prefers-reduced-motion: reduce
 * - No heavy animation libraries needed
 */
export function useScrollReveal(containerRef, options = {}) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    // If reduced motion is requested, ensure immediate visibility
    if (prefersReducedMotion) {
      container.classList.add('reveal-ready');
      const items = container.querySelectorAll('.reveal-item');
      items.forEach((item) => item.classList.add('is-revealed'));
      return;
    }

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Fallback: make everything visible
      return;
    }

    // Activate the ready class so initial transforms take effect smoothly
    container.classList.add('reveal-ready');

    const items = container.querySelectorAll('.reveal-item');
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
      },
    );

    items.forEach((item) => observer.observe(item));

    return () => {
      observer.disconnect();
    };
  }, [containerRef, prefersReducedMotion, options.threshold, options.rootMargin]);
}
