import { useGSAP } from '@gsap/react';
import { gsap } from '../animations/gsapConfig';
import { useReducedMotion } from './useReducedMotion';

/** Small, one-time scroll reveals tuned for touch screens. */
export function useMobileScrollReveal(scopeRef, selector) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !scopeRef.current) return;

      const media = gsap.matchMedia();
      media.add('(max-width: 899px)', () => {
        const targets = scopeRef.current.querySelectorAll(selector);

        targets.forEach((target, index) => {
          gsap.fromTo(
            target,
            { opacity: 0, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              delay: Math.min(index * 0.045, 0.16),
              ease: 'power3.out',
              scrollTrigger: {
                trigger: target,
                start: 'top 88%',
                once: true,
                fastScrollEnd: true,
              },
            },
          );
        });
      });

      return () => media.revert();
    },
    { scope: scopeRef, dependencies: [reducedMotion, selector], revertOnUpdate: true },
  );
}
