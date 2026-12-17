import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "../animations/gsapConfig";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Keeps a sidebar list in view while its container scrolls.
 * CSS position: sticky does not survive ScrollSmoother's transformed
 * scroll container, so this pins the element with ScrollTrigger instead.
 */
export function usePinSidebar(sidebarRef, containerRef, { start = 100 } = {}) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sidebarRef.current || !containerRef.current) {
        return undefined;
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 960px)", () => {
        // Release the list as soon as the footer reaches the viewport.
        const footer = document.querySelector(".site-footer");
        ScrollTrigger.create({
          trigger: sidebarRef.current,
          start: `top ${start}px`,
          endTrigger: footer ?? containerRef.current,
          end: footer ? "top 120px" : "bottom 120px",
          pin: sidebarRef.current,
          pinSpacing: false,
          pinType: "transform",
          invalidateOnRefresh: true,
        });
      });

      return () => mm.revert();
    },
    { dependencies: [reducedMotion, start] }
  );
}
