import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { RouterProvider, useRouter } from "./router/Router";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ScrollIndicator } from "./components/ui/ScrollIndicator";
import { ScrollSmoother, ScrollTrigger } from "./animations/gsapConfig";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { Home } from "./pages/Home/Home";
import { Approach } from "./pages/Approach/Approach";
import { Capabilities } from "./pages/Capabilities/Capabilities";
import { Work } from "./pages/Work/Work";
import { Process } from "./pages/Process/Process";
import { StartProject } from "./pages/StartProject/StartProject";
import { PrivacyPolicy } from "./pages/PrivacyPolicy/PrivacyPolicy";
import { TermsAndConditions } from "./pages/TermsAndConditions/TermsAndConditions";
import { NotFound } from "./pages/NotFound/NotFound";

import "./styles/global.css";

const ROUTES = {
  "/approach": Approach,
  "/capabilities": Capabilities,
  "/work": Work,
  "/process": Process,
  "/start-project": StartProject,
  "/privacy-policy": PrivacyPolicy,
  "/terms-and-conditions": TermsAndConditions,
};

function AppRoutes({ contactName, onContactNameChange }) {
  const { path } = useRouter();

  if (path === "/") {
    return (
      <Home
        contactName={contactName}
        onContactNameChange={onContactNameChange}
      />
    );
  }

  const Page = ROUTES[path];
  return Page ? <Page /> : <NotFound />;
}

function AppContent() {
  const [contactName, setContactName] = useState("");
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const smootherRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { path } = useRouter();

  // Initialize GSAP ScrollSmoother before child effects wire up ScrollTriggers
  useLayoutEffect(() => {
    if (reducedMotion || typeof window === "undefined") return undefined;
    if (!wrapperRef.current || !contentRef.current) return undefined;

    // Ensure any pinned elements inside #smooth-content default to transform pinning
    ScrollTrigger.defaults({ pinType: "transform" });

    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.2,
      effects: false,
      smoothTouch: 0.1,
      normalizeScroll: false,
    });
    smootherRef.current = smoother;

    // Anchor click handler for smooth scrolling to sections
    const handleAnchorClick = (e) => {
      if (e.defaultPrevented) return;
      const target = e.target.closest("a[href^='#']");
      if (!target) return;
      const hash = target.getAttribute("href");
      if (hash && hash !== "#" && hash !== "#main-content") {
        const el = document.querySelector(hash);
        if (el) {
          e.preventDefault();
          smoother.scrollTo(el, true, "top 75px");
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    ScrollTrigger.refresh();

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      smootherRef.current = null;
      smoother.kill();
    };
  }, [reducedMotion]);

  // Reset scroll and recalculate triggers whenever the route changes.
  useEffect(() => {
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(0, false);
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [path]);

  return (
    <div className="app-container">
      {/* Brand-integrated Scroll Progress Indicator */}
      <ScrollIndicator reducedMotion={reducedMotion} />

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Persistent Floating Navigation */}
      <Navbar />

      {/* ScrollSmoother Structural Hierarchy */}
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          <main id="main-content" tabIndex={-1}>
            <AppRoutes
              contactName={contactName}
              onContactNameChange={setContactName}
            />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </RouterProvider>
  );
}
