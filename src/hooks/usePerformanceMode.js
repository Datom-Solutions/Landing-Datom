import { useState } from 'react';

/**
 * Detects devices where the full WebGL/animation stack is too expensive.
 *
 * The site renders several live canvases (background grid, hero shader, four
 * lanyards, reflective card, footer grid). That is fine on a fast desktop, but
 * it overwhelms phones and WebKit/Safari, where it causes dropped frames,
 * battery drain and scrolling that feels stuck.
 */
export function detectLiteMode() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;

  const nav = navigator;
  const ua = nav.userAgent || '';
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const coarsePointer = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false;
  const ios = /iPhone|iPad|iPod/i.test(ua);
  const appleWebKit =
    /Apple/i.test(nav.vendor || '') &&
    /Safari/i.test(ua) &&
    !/(Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS)/i.test(ua);
  const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const saveData = nav.connection?.saveData === true;

  return Boolean(
    reduce || coarsePointer || ios || appleWebKit || lowCores || lowMemory || saveData,
  );
}

/** Reactive version of {@link detectLiteMode} for components. */
export function useLiteMode() {
  const [lite] = useState(detectLiteMode);
  return lite;
}
