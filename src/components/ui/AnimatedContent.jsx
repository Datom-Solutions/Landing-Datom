import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../../animations/gsapConfig';

// Adapted from the open-source React Bits AnimatedContent component.
// Kept visible before effects run so content remains usable if JavaScript fails.
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export function AnimatedContent({
  children,
  distance = 20,
  duration = 0.52,
  delay = 0,
  threshold = 0.12,
  trigger = 'scroll',
  className = '',
}) {
  const ref = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      const tween = gsap.fromTo(
        element,
        { y: distance, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      );
      if (trigger !== 'mount') tween.pause();

      if (trigger === 'mount') {
        tween.play();
        return;
      }

      ScrollTrigger.create({
        trigger: element,
        start: `top ${(1 - threshold) * 100}%`,
        once: true,
        onEnter: () => tween.play(),
      });
    }, element);

    return () => context.revert();
  }, [distance, duration, delay, threshold, trigger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
