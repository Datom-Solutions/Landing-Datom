import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function HeroCanvas({ className = '' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const animState = useRef({
    progress: 0,
    rotation: 0,
    pulse: 0,
    mouseTiltX: 0,
    mouseTiltY: 0,
  });

  useGSAP(
    () => {
      if (reducedMotion) {
        animState.current.progress = 1;
        return;
      }

      // Scroll-scrubbed assembly of the atom & orbits
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
        onUpdate: (self) => {
          animState.current.progress = self.progress;
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      animState.current.mouseTiltX = x * 0.4;
      animState.current.mouseTiltY = y * 0.4;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    let t = 0;

    const render = () => {
      t += 0.015;
      const progress = animState.current.progress;
      const tiltX = animState.current.mouseTiltX;
      const tiltY = animState.current.mouseTiltY;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.38;

      // As user scrolls, radius contracts slightly and orbits lock into perfect alignment
      // At progress = 0: expansive floating orbits
      // At progress = 1: locked tightly around nucleus
      const rx = baseRadius * (1.1 - progress * 0.2);
      const ry = baseRadius * 0.38 * (1.3 - progress * 0.35);

      ctx.save();
      ctx.translate(cx, cy);

      // Subtle tilt from mouse
      ctx.transform(1, tiltY * 0.2, tiltX * 0.2, 1, 0, 0);

      // Background ambient telemetry rings
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 1.25, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 12]);
      ctx.stroke();
      ctx.setLineDash([]);

      // 3 Orbits angles:
      // Orbit 1: -30 deg + scroll rotation
      // Orbit 2: +30 deg - scroll rotation
      // Orbit 3: 90 deg + scroll flip
      const orbitConfigs = [
        {
          angle: -Math.PI / 6 + progress * 0.4 + t * 0.15,
          speed: 1.2,
          nodeColor: '#0062FF',
          strokeAlpha: 0.75,
        },
        {
          angle: Math.PI / 6 - progress * 0.4 - t * 0.12,
          speed: -0.9,
          nodeColor: '#0062FF',
          strokeAlpha: 0.75,
        },
        {
          angle: Math.PI / 2 + progress * 0.6 + t * 0.18,
          speed: 1.4,
          nodeColor: '#FFFFFF',
          strokeAlpha: 0.85,
        },
      ];

      orbitConfigs.forEach((orb, i) => {
        ctx.save();
        ctx.rotate(orb.angle);

        // Orbit ellipse path
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${orb.strokeAlpha * (0.4 + progress * 0.5)})`;
        ctx.lineWidth = 1.25 + progress * 0.5;
        ctx.stroke();

        // Orbiting electron node
        const nodeAngle = t * orb.speed + (i * Math.PI) / 1.5;
        const nx = Math.cos(nodeAngle) * rx;
        const ny = Math.sin(nodeAngle) * ry;

        // Electron glow
        const glowGrad = ctx.createRadialGradient(nx, ny, 0, nx, ny, 12);
        glowGrad.addColorStop(0, orb.nodeColor);
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(nx, ny, 12, 0, Math.PI * 2);
        ctx.fill();

        // Electron core
        ctx.fillStyle = orb.nodeColor;
        ctx.beginPath();
        ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });

      // Electric Blue Rounded-Square Nucleus in Center
      const nucleusSize = 28 + progress * 8;
      const halfSize = nucleusSize / 2;
      const cornerRadius = 6 + progress * 2;

      // Nucleus energetic pulse
      const pulseSize = nucleusSize * (1 + Math.sin(t * 3) * 0.08);
      const pulseHalf = pulseSize / 2;

      // Nucleus Outer Aura
      const auraGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, 48 + progress * 16);
      auraGrad.addColorStop(0, 'rgba(0, 98, 255, 0.45)');
      auraGrad.addColorStop(0.5, 'rgba(0, 98, 255, 0.12)');
      auraGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 48 + progress * 16, 0, Math.PI * 2);
      ctx.fill();

      // Rounded-square nucleus path
      ctx.beginPath();
      ctx.roundRect(-pulseHalf, -pulseHalf, pulseSize, pulseSize, cornerRadius);
      ctx.fillStyle = '#0062FF';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inner core highlight
      ctx.beginPath();
      ctx.roundRect(
        -halfSize * 0.5,
        -halfSize * 0.5,
        nucleusSize * 0.5,
        nucleusSize * 0.5,
        cornerRadius * 0.5,
      );
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.fill();

      // Telemetry readouts around nucleus
      ctx.font = "9px 'IBM Plex Mono', monospace";
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.textAlign = 'center';
      ctx.fillText(
        `DATOM // KERNEL v2.6 // ORBIT: ${(progress * 100).toFixed(0)}%`,
        0,
        baseRadius * 0.75,
      );

      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
    };
  }, [reducedMotion]);

  return (
    <div ref={containerRef} className={`hero-canvas-wrap ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="hero-canvas" />
    </div>
  );
}
