import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { StickyCta } from './components/ui/StickyCta';
import { Hero } from './components/sections/Hero';
import { Positioning } from './components/sections/Positioning';
import { Capabilities } from './components/sections/Capabilities';
import { Solutions } from './components/sections/Solutions';
import { Process } from './components/sections/Process';
import { Work } from './components/sections/Work';
import { Engagement } from './components/sections/Engagement';
import { Contact } from './components/sections/Contact';
import { ScrollIndicator } from './components/ui/ScrollIndicator';
import { ScrollSmoother, ScrollTrigger } from './animations/gsapConfig';
import { initScrollReveal } from './utils/scrollReveal';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLiteMode } from './hooks/usePerformanceMode';

import './styles/global.css';

function AppContent() {
  const [contactName, setContactName] = useState('');
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const smootherRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const liteMode = useLiteMode();

  // CSS scroll reveals: pre-hidden in CSS (scripting-only), revealed by
  // IntersectionObserver shortly before entering the viewport.
  useEffect(() => initScrollReveal(), []);

  // Initialize GSAP ScrollSmoother before child effects wire up ScrollTriggers.
  // Native scrolling is meaningfully faster on touch devices and WebKit, so the
  // smoother is reserved for full-power desktop browsers.
  useLayoutEffect(() => {
    if (reducedMotion || liteMode || typeof window === 'undefined') return undefined;
    if (!wrapperRef.current || !contentRef.current) return undefined;

    const isTouch = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false;

    // Ensure any pinned elements inside #smooth-content default to transform pinning
    ScrollTrigger.defaults({ pinType: 'transform' });

    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      smooth: 1.2,
      effects: false,
      smoothTouch: isTouch ? 0.12 : 0.1,
      normalizeScroll: false,
    });
    smootherRef.current = smoother;

    // Anchor click handler for smooth scrolling to sections
    const handleAnchorClick = (e) => {
      if (e.defaultPrevented) return;
      const target = e.target.closest("a[href^='#']");
      if (!target) return;
      const hash = target.getAttribute('href');
      if (hash && hash !== '#' && hash !== '#main-content') {
        const el = document.querySelector(hash);
        if (el) {
          e.preventDefault();
          smoother.scrollTo(el, true, 'top 75px');
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    ScrollTrigger.refresh();

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      smootherRef.current = null;
      smoother.kill();
    };
  }, [reducedMotion, liteMode]);

  useEffect(() => {
    let cancelled = false;
    let idleId = 0;
    let timerId = 0;
    const refresh = () => {
      if (cancelled) return;
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(
          () => {
            if (!cancelled) ScrollTrigger.refresh();
          },
          { timeout: 1500 },
        );
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) ScrollTrigger.refresh();
        }, 300);
      }
    };
    // Single refresh after fonts/layout settle.
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(refresh);
    else refresh();

    return () => {
      cancelled = true;
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      window.clearTimeout(timerId);
    };
  }, []);

  return (
    <div className="app-container">
      {/* Single fixed background layer shared by every dark section */}
      <div className="data-horizon" aria-hidden="true" />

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
            <Hero />
            <Positioning />
            <Work />
            <Capabilities />
            <Solutions />
            <Process />
            <Engagement />
            <Contact contactName={contactName} onContactNameChange={setContactName} />
          </main>

          <Footer />
        </div>
      </div>

      {/* Mobile conversion bar (fixed; outside the smoother transform) */}
      <StickyCta />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
