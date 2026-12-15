import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLiteMode } from '../../hooks/usePerformanceMode';
import './BlurInText.css';

/**
 * Calm single-element reveal. The text stays whole — no per-character
 * splitting, blur or stagger — so headings never flicker while scrolling.
 */
export function BlurInText({ text, className = '', duration = 0.45, delay = 0, as: Tag = 'span' }) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const liteMode = useLiteMode();

  useGSAP(
    () => {
      if (reducedMotion || liteMode || !containerRef.current) return;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 92%',
            once: true,
          },
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [text, duration, delay, reducedMotion, liteMode],
      revertOnUpdate: true,
    },
  );

  return (
    <Tag ref={containerRef} className={`reveal-text ${className}`.trim()}>
      {text}
    </Tag>
  );
}
