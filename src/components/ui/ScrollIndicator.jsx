import { useRef, useEffect, useCallback } from 'react';
import { ScrollTrigger, ScrollSmoother } from '../../animations/gsapConfig';
import './ScrollIndicator.css';

/**
 * ScrollIndicator
 *
 * Modern thin horizontal scroll progress bar.
 * A slender line runs along the top edge of the viewport and fills from
 * left to right in proportion to scroll progress. Clicking anywhere on the
 * bar returns the visitor to the top of the page.
 *
 * Replaces the previous vertical scroll-following pill.
 */
export function ScrollIndicator({ reducedMotion }) {
  const fillRef = useRef(null);

  const scrollToTop = useCallback(
    (event) => {
      event.preventDefault();
      event.stopPropagation();
      const smoother = ScrollSmoother.get();
      if (smoother) {
        smoother.scrollTo(0, true);
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  useEffect(() => {
    if (reducedMotion) return undefined;

    const fill = fillRef.current;
    if (!fill) return undefined;

    let trigger;

    const update = () => {
      if (!trigger) return;
      const progress = Math.max(0, Math.min(trigger.progress, 1));
      fill.style.transform = `scaleX(${progress})`;
    };

    trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: update,
      invalidateOnRefresh: true,
    });

    update();

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  return (
    <button
      type="button"
      className="scroll-progress-bar"
      aria-label="Scroll to top"
      onClick={scrollToTop}
    >
      <span ref={fillRef} className="scroll-progress-bar__fill" aria-hidden="true" />
    </button>
  );
}
