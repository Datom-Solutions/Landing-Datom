import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useGSAP } from '@gsap/react';

// Register all GSAP plugins once globally
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, MotionPathPlugin, useGSAP);
  // Prevent mobile browser toolbar show/hide from forcing mid-scroll refreshes
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const ANIMATION_TOKENS = {
  durations: {
    micro: 0.18,
    fast: 0.35,
    normal: 0.65,
    slow: 0.95,
    cinematic: 1.3,
  },
  easings: {
    precision: 'power3.out',
    smooth: 'power2.out',
    inOut: 'power2.inOut',
    expo: 'expo.out',
    fluid: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  staggers: {
    fast: 0.04,
    normal: 0.08,
    relaxed: 0.14,
  },
};

/**
 * Reusable motion helper for scroll-driven entrances
 */
export function createScrollReveal(target, vars = {}, triggerOptions = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, y: vars.y ?? 28, ...vars.from },
    {
      opacity: 1,
      y: 0,
      duration: vars.duration ?? ANIMATION_TOKENS.durations.normal,
      ease: vars.ease ?? ANIMATION_TOKENS.easings.precision,
      stagger: vars.stagger ?? 0,
      scrollTrigger: {
        trigger: triggerOptions.trigger || target,
        start: triggerOptions.start || 'top 86%',
        once: triggerOptions.once ?? true,
        ...triggerOptions,
      },
      ...vars.to,
    },
  );
}

export { gsap, ScrollTrigger, ScrollSmoother, MotionPathPlugin, useGSAP };
