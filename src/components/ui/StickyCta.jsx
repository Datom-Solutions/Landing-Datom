import { useEffect, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { useContactLinks } from '../../hooks/useContactLinks';
import './StickyCta.css';

/**
 * Persistent mobile conversion bar: the primary action (get a UI
 * preview) and the direct WhatsApp channel stay reachable without
 * scrolling back up. Appears after the first screen, hides while the
 * contact section itself is on screen, and never renders on desktop.
 */
export function StickyCta() {
  const { t } = useLanguage();
  const contact = useContactLinks();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let contactVisible = false;
    let pastHero = false;
    let raf = 0;

    const update = () => {
      raf = 0;
      setVisible(pastHero && !contactVisible);
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.7;
      schedule();
    };

    onScroll();
    update();

    const contact = document.querySelector('#contact');
    const observer =
      contact && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              contactVisible = entries.some((entry) => entry.isIntersecting);
              schedule();
            },
            { threshold: 0.08 },
          )
        : null;
    if (observer && contact) observer.observe(contact);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', schedule);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={`sticky-cta${visible ? ' is-visible' : ''}`} aria-hidden={!visible}>
      <a href="#contact" className="sticky-cta__primary" tabIndex={visible ? 0 : -1}>
        <span>{t('cta_start')}</span>
      </a>
      <a
        href={contact?.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-cta__wa"
        tabIndex={visible ? 0 : -1}
        aria-label={t('wa_instant')}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>
    </div>
  );
}
