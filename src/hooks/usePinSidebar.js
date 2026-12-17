import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../animations/gsapConfig";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Keeps a sidebar list in view while its container scrolls.
 * CSS position: sticky does not survive ScrollSmoother's transformed
 * scroll container, so this pins the element with ScrollTrigger instead.
 */
export function usePinSidebar(
  sidebarRef,
  containerRef,
  { start = 100, end = "bottom 120px", endRef, minWidth = 0 } = {}
) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sidebarRef.current || !containerRef.current) {
        return undefined;
      }

      const mm = gsap.matchMedia();
      mm.add(`(min-width: ${minWidth}px)`, () => {
        // Release the list at the end of the last section, before the footer.
        ScrollTrigger.create({
          trigger: sidebarRef.current,
          start: `top ${start}px`,
          endTrigger: endRef?.current ?? containerRef.current,
          end,
          pin: sidebarRef.current,
          pinSpacing: false,
          pinType: "transform",
          invalidateOnRefresh: true,
        });
      });

      return () => mm.revert();
    },
    { dependencies: [reducedMotion, start, end, minWidth] }
  );
}
