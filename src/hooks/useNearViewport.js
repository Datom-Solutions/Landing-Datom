import { useEffect, useState } from 'react';

/**
 * True when the browser exposes IntersectionObserver. Computed during render so
 * the state initialiser can handle old browsers without setting state inside an
 * effect (which React explicitly discourages).
 */
function supportsObserver() {
  return typeof window !== 'undefined' && typeof window.IntersectionObserver !== 'undefined';
}

/**
 * Reports whether the element attached to `ref` is within `rootMargin` of the
 * viewport. Used to defer expensive WebGL components (three.js, shaders) until
 * the visitor is close enough to see them. The flag latches to `true` so a
 * component is never torn down while the visitor scrolls back up.
 *
 * Browsers without IntersectionObserver (very old engines) render the heavy
 * component immediately rather than never.
 */
export function useNearViewport(ref, rootMargin = '600px 0px') {
  const [near, setNear] = useState(() => !supportsObserver());

  useEffect(() => {
    if (near) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [near, ref, rootMargin]);

  return near;
}
