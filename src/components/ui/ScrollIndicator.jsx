import { useRef, useEffect } from "react";
import { ScrollTrigger } from "../../animations/gsapConfig";
import "./ScrollIndicator.css";

/**
 * ScrollIndicator
 *
 * Thin horizontal scroll progress bar along the top edge. Purely visual:
 * it never intercepts clicks or taps.
 */
export function ScrollIndicator({ reducedMotion }) {
  const fillRef = useRef(null);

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
      end: "max",
      onUpdate: update,
      invalidateOnRefresh: true,
    });

    update();

    return () => {
      trigger.kill();
    };
  }, [reducedMotion]);

  return (
    <div className="scroll-progress-bar" aria-hidden="true">
      <span ref={fillRef} className="scroll-progress-bar__fill" />
    </div>
  );
}
