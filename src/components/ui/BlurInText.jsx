import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './BlurInText.css';

/**
 * Split text animation that keeps the original text available to assistive
 * technology and is skipped entirely for reduced-motion users.
 */
export function BlurInText({
  text,
  by = 'chars',
  className = '',
  duration = 0.7,
  delay = 0,
  stagger = 0.02,
  ease = 'power3.out',
  once = true,
  as: Tag = 'span',
}) {
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const words = String(text).split(/\s+/).filter(Boolean);
  const units = by === 'words' ? words : [...String(text)];

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      const targets = containerRef.current.querySelectorAll('.blur-unit');
      if (!targets.length) return;

      const isMobile = window.innerWidth < 768;
      gsap.fromTo(
        targets,
        { opacity: 0, filter: isMobile ? 'blur(4px)' : 'blur(8px)', yPercent: 20 },
        {
          opacity: 1,
          filter: 'blur(0px)',
          yPercent: 0,
          duration,
          delay,
          stagger,
          ease,
          force3D: true,
          onComplete: () => {
            gsap.set(targets, { clearProps: 'filter,willChange' });
          },
          scrollTrigger: once
            ? { trigger: containerRef.current, start: 'top 90%', once: true }
            : undefined,
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [text, by, duration, delay, stagger, ease, once, reducedMotion],
      revertOnUpdate: true,
    },
  );

  if (reducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  if (by === 'words') {
    return (
      <Tag ref={containerRef} className={className}>
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {units.map((word, wordIndex) => (
            <span className="blur-word" key={`word-${wordIndex}`}>
              <span className="blur-unit">{word}</span>
              {wordIndex < units.length - 1 && <span className="blur-space">&nbsp;</span>}
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  return (
    <Tag ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {units.map((char, index) => (
          <span className="blur-unit" key={`char-${index}`}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </Tag>
  );
}
