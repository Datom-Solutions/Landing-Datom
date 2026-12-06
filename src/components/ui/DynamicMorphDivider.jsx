import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './DynamicMorphDivider.css';

export function DynamicMorphDivider({ id = 'morph-divider', flipped = false }) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const reducedMotion = useReducedMotion();

  // Morph targets: orbital arch curve to tension line
  const shapeA = 'M0,70 Q720,10 1440,70 L1440,90 L0,90 Z';
  const shapeB = 'M0,20 Q720,85 1440,20 L1440,90 L0,90 Z';

  useGSAP(
    () => {
      if (reducedMotion || !pathRef.current) return;

      gsap.to(pathRef.current, {
        morphSVG: shapeB,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          end: 'bottom 30%',
          scrub: 0.8,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div
      ref={containerRef}
      id={id}
      className={`dynamic-morph-divider ${flipped ? 'dynamic-morph-divider--flipped' : ''}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="morph-svg"
      >
        <path
          ref={pathRef}
          d={shapeA}
          fill="var(--bg-surface)"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
}
