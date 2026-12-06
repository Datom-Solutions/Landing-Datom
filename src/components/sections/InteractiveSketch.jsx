import { useState, useId, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../hooks/useLanguage';
import { SKETCH_CATEGORIES } from '../../data/sketchCategories';
import './InteractiveSketch.css';

export function InteractiveSketch({ businessName, onBusinessNameChange, className = '' }) {
  const { lang, t, dir } = useLanguage();
  const [selectedKind, setSelectedKind] = useState('clinic');
  const inputId = useId();
  const panelRef = useRef(null);
  const mountedRef = useRef(false);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!mountedRef.current) {
        mountedRef.current = true;
        return;
      }
      if (reducedMotion) return;

      gsap.fromTo(
        '.sketch-window__content',
        { autoAlpha: 0.6, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power3.out' },
      );
    },
    { scope: panelRef, dependencies: [selectedKind, reducedMotion], revertOnUpdate: true },
  );

  const currentCategory =
    SKETCH_CATEGORIES.find((cat) => cat.id === selectedKind) || SKETCH_CATEGORIES[0];
  const catContent = currentCategory.content[lang] || currentCategory.content.en;

  const formatSlug = (str) => {
    const trimmed = str.trim().toLowerCase();
    if (!trimmed) return 'preview.datom.eg';
    const latinSlug = trimmed.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return latinSlug ? `${latinSlug}.eg` : 'preview.datom.eg';
  };

  const displayName = businessName.trim() || t('default_business');
  const displayUrl = formatSlug(businessName);

  return (
    <div ref={panelRef} className={`sketch-engine ${className}`} dir={dir}>
      {/* Header bar with terminal status */}
      <div className="sketch-engine__header">
        <div className="sketch-engine__header-left">
          <span className="sketch-engine__live-beacon" aria-hidden="true" />
          <span className="sketch-engine__badge font-mono">{t('preview_live')}</span>
        </div>
        <div className="sketch-engine__header-right">
          <span className="sketch-engine__tag font-mono">{t('preview_sketch')}</span>
        </div>
      </div>

      {/* Input row */}
      <div className="sketch-engine__controls">
        <label htmlFor={inputId} className="sketch-engine__label font-mono">
          {t('try_label')}
        </label>
        <div className="sketch-engine__input-wrap">
          <input
            id={inputId}
            type="text"
            className="sketch-engine__input"
            placeholder={t('try_ph')}
            value={businessName}
            onChange={(e) => onBusinessNameChange(e.target.value)}
            maxLength={48}
            autoComplete="off"
            spellCheck="false"
          />
          {businessName && (
            <button
              type="button"
              className="sketch-engine__clear font-mono"
              onClick={() => onBusinessNameChange('')}
              aria-label="Clear business name"
            >
              CLEAR
            </button>
          )}
        </div>

        {/* Category sector selectors */}
        <div className="sketch-engine__sectors" role="tablist" aria-label="Business categories">
          {SKETCH_CATEGORIES.map((cat) => {
            const isSelected = cat.id === selectedKind;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isSelected}
                className={`sketch-engine__sector-btn font-mono ${isSelected ? 'sketch-engine__sector-btn--active' : ''}`}
                onClick={() => setSelectedKind(cat.id)}
              >
                <span className="sector-btn__indicator" />
                <span>{t(cat.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Preview Display Card (Browser Mockup) */}
      <div className="sketch-window">
        {/* Browser Topbar */}
        <div className="sketch-window__topbar">
          <div className="sketch-window__dots" aria-hidden="true">
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-dot" />
          </div>
          <div className="sketch-window__url font-mono">
            <svg
              className="url-lock"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2.5"
                y="5"
                width="7"
                height="5"
                rx="1"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M4 5V3.8a2 2 0 0 1 4 0V5"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
            <span className="url-protocol">https://</span>
            <span className="url-domain">{displayUrl}</span>
          </div>
          <div className="sketch-window__ping font-mono">
            <span className="ping-dot" />
            <span>{t('preview_ready')}</span>
          </div>
        </div>

        {/* Browser Viewport Content */}
        <div className="sketch-window__content">
          <div className="sketch-mock-header">
            <div className="mock-logo font-display">
              <span className="mock-logo__square" />
              <span>{displayName}</span>
            </div>
            <div className="mock-nav">
              <span className="mock-nav-item font-mono">{t('chip_1')}</span>
              <span className="mock-nav-item font-mono">{t('chip_2')}</span>
              <span className="mock-nav-item font-mono">{t('chip_3')}</span>
            </div>
          </div>

          <div className="sketch-mock-hero">
            <span className="mock-kicker font-mono">{catContent.kicker}</span>
            <h4 className="mock-headline font-display">{catContent.headline}</h4>

            <div className="mock-actions">
              <span className="mock-btn mock-btn--primary font-mono">{catContent.cta}</span>
              <span className="mock-btn mock-btn--secondary font-mono">{t('cta_wa')}</span>
            </div>

            <div className="mock-chips">
              {catContent.chips.map((chip, idx) => (
                <span key={idx} className="mock-chip font-mono">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Fineprint */}
        <div className="sketch-engine__footer font-mono">
          <span>{t('try_fine')}</span>
        </div>
      </div>
    </div>
  );
}
