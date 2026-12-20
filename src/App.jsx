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
import {
  ScrollSmoother,
  ScrollTrigger,
  getScrollY,
  scrollToTarget,
} from "./animations/gsapConfig";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useLowPowerDevice } from "./hooks/useLowPowerDevice";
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
  const prevPathRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const lowPower = useLowPowerDevice();
  const { path, navType, saveScroll, getSavedScroll } = useRouter();

  // Initialize GSAP ScrollSmoother before child effects wire up ScrollTriggers.
  // Keep native scrolling for reduced-motion users and low-power devices.
  useIsomorphicLayoutEffect(() => {
    if (reducedMotion || lowPower || typeof window === "undefined") {
      ScrollTrigger.defaults({ pinType: "transform" });
      return undefined;
    }
    if (!wrapperRef.current || !contentRef.current) return undefined;

    // Prevent duplicate instances during StrictMode double-mount or hot reload.
    ScrollSmoother.get()?.kill();
    ScrollTrigger.defaults({ pinType: "transform" });

    // Responsive, restrained smoothing on desktop; native touch momentum on
    // touch devices (smoothTouch: 0) avoids scroll lag or hijacking.
    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 0.85,
      effects: false,
      smoothTouch: 0,
      normalizeScroll: false,
      ignoreMobileResize: true,
    });

    // Anchor click handler for smooth scrolling to in-page sections.
    const handleAnchorClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
      const target = e.target.closest("a[href^='#']");
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      if (hash === "#main-content") {
        e.preventDefault();
        const main = document.getElementById("main-content");
        if (main) {
          scrollToTarget(main, { smooth: false, offset: 0 });
          main.focus({ preventScroll: true });
        }
        return;
      }
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        window.history.pushState({}, "", hash);
        scrollToTarget(el, { smooth: true, offset: 84 });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    ScrollTrigger.refresh();

    let lastContentHeight = contentRef.current.offsetHeight;
    let resizeRaf = 0;
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (!contentRef.current || ScrollTrigger.isRefreshing) return;
            const nextHeight = contentRef.current.offsetHeight;
            if (Math.abs(nextHeight - lastContentHeight) <= 2) return;
            lastContentHeight = nextHeight;
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
              ScrollTrigger.refresh();
            });
          })
        : null;
    resizeObserver?.observe(contentRef.current);

    return () => {
      cancelAnimationFrame(resizeRaf);
      resizeObserver?.disconnect();
      document.removeEventListener("click", handleAnchorClick);
      smoother.kill();
    };
  }, [reducedMotion, lowPower]);

  // Save scroll position on route exit, restore on back/forward, honor hashes,
  // and refresh ScrollTriggers cleanly once route content settles.
  useEffect(() => {
    const prevPath = prevPathRef.current;
    if (prevPath !== null && prevPath !== path) {
      saveScroll(prevPath, getScrollY());
    }
    prevPathRef.current = path;

    const hash = typeof window !== "undefined" ? window.location.hash : "";
    let rafId = 0;

    if (hash && hash !== "#") {
      rafId = requestAnimationFrame(() => {
        scrollToTarget(hash, { smooth: !reducedMotion, offset: 84 });
        ScrollTrigger.refresh();
      });
    } else if (navType === "pop") {
      const targetY = getSavedScroll(path);
      rafId = requestAnimationFrame(() => {
        scrollToTarget(targetY, { smooth: false });
        ScrollTrigger.refresh();
      });
    } else if (navType === "push") {
      scrollToTarget(0, { smooth: false });
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    } else {
      rafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => cancelAnimationFrame(rafId);
  }, [path, navType, reducedMotion, saveScroll, getSavedScroll]);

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

export default function App({ initialPath, initialLang, ssrPages }) {
  return (
    <RouterProvider initialPath={initialPath} initialLang={initialLang}>
      <LanguageProvider initialLang={initialLang}>
        <AppContent ssrPages={ssrPages} />
      </LanguageProvider>
    </RouterProvider>
  );
}
