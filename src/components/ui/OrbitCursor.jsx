import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './OrbitCursor.css';

export function OrbitCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(pointer: fine)').matches;
  });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Only enable on pointer fine (desktop mouse) and when reduced motion is false
    if (reducedMotion || !enabled) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check if target or parent is interactive
      const target = e.target;
      if (
        target &&
        target.closest("a, button, input, textarea, select, [role='button'], .clickable")
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const loop = () => {
      // Smooth interpolation for the outer orbit ring
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, enabled]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      className={`orbit-cursor ${hovered ? 'orbit-cursor--hovered' : ''}`}
      aria-hidden="true"
    >
      {/* Outer orbit ring */}
      <div ref={ringRef} className="orbit-cursor__ring">
        <span className="orbit-cursor__satellite" />
      </div>
      {/* Center nucleus dot */}
      <div ref={dotRef} className="orbit-cursor__nucleus" />
    </div>
  );
}
