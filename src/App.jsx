import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { LanguageProvider } from "./context/LanguageContext";
import { RouterProvider } from "./router/Router";
import { useRouter } from "./router/useRouter";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ScrollIndicator } from "./components/ui/ScrollIndicator";
import { ScrollSmoother, ScrollTrigger } from "./animations/gsapConfig";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useIsomorphicLayoutEffect } from "./hooks/useIsomorphicLayoutEffect";
import { Home } from "./pages/Home/Home";
import { StructuredData } from "./components/seo/StructuredData";
import "./styles/global.css";

// Home stays eager for the first paint; every other route is split.
const Approach = lazy(() => import("./pages/Approach/Approach"));
const Capabilities = lazy(() => import("./pages/Capabilities/Capabilities"));
const Work = lazy(() => import("./pages/Work/Work"));
const Process = lazy(() => import("./pages/Process/Process"));
const StartProject = lazy(() => import("./pages/StartProject/StartProject"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy/PrivacyPolicy"));
const TermsAndConditions = lazy(
  () => import("./pages/TermsAndConditions/TermsAndConditions")
);
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

const ROUTES = {
  "/approach": Approach,
  "/capabilities": Capabilities,
  "/work": Work,
  "/process": Process,
  "/start-project": StartProject,
  "/privacy-policy": PrivacyPolicy,
  "/terms-and-conditions": TermsAndConditions,
};

function AppRoutes({ contactName, onContactNameChange, ssrPages }) {
  const { path } = useRouter();

  if (path === "/") {
    const HomePage = ssrPages?.["/"] ?? Home;
    return (
      <HomePage
        contactName={contactName}
        onContactNameChange={onContactNameChange}
      />
    );
  }

  const Page = ssrPages?.[path] ?? ROUTES[path];
  return (
    <Suspense fallback={null}>{Page ? <Page /> : <NotFound />}</Suspense>
  );
}

function AppContent({ ssrPages }) {
  const [contactName, setContactName] = useState("");
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const smootherRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const { path } = useRouter();

  // Initialize GSAP ScrollSmoother before child effects wire up ScrollTriggers
  useIsomorphicLayoutEffect(() => {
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
      <StructuredData />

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
              ssrPages={ssrPages}
            />
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}

export default function App({ initialPath, ssrPages }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <LanguageProvider>
        <AppContent ssrPages={ssrPages} />
      </LanguageProvider>
    </RouterProvider>
  );
}
