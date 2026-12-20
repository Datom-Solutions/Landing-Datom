/**
 * TextType — Typewriter animation component
 * Matching the ReactBits TextType animation:
 * https://reactbits.dev/text-animations/text-type
 *
 * Characters typed one-by-one with a blinking cursor.
 * Cycles through an array of texts with delete-then-retype.
 * RTL-aware: the cursor is placed at the visual end of the typed text
 * in both LTR and Arabic layouts.
 */

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './TextType.css';

export function TextType({
  texts = [],
  typingSpeed = 80,
  deletingSpeed = 45,
  pauseDuration = 2200,
  loop = true,
  className = '',
  cursor = true,
  cursorChar = '|',
  maxCycles = 1,
  startDelay = 900,
}) {
  const prefersReducedMotion = useReducedMotion();
  const textRef = useRef(null);
  const rootRef = useRef(null);
  const [settled, setSettled] = useState(false);

  // Key the animation on the text *content*, not array identity: callers
  // pass inline arrays (new identity on every render), and restarting on
  // identity change reset typing mid-word.
  const textsKey = texts.join('\u0001');
  const textsRef = useRef(texts);

  // Stable initial/final text so prerendered HTML shows a complete headline.
  const initialText = texts[0] ?? '';

  useEffect(() => {
    textsRef.current = texts;
  });

  useEffect(() => {
    const node = textRef.current;
    const root = rootRef.current;
    const list = textsRef.current;
    if (!node || !root || !list.length || prefersReducedMotion) return undefined;

    setSettled(false);

    // Start from the complete first phrase (already rendered) then animate.
    node.textContent = initialText;

    let textIndex = 0;
    let charCount = initialText.length;
    let phase = 'pausing'; // "typing" | "deleting" | "pausing"
    let timer = 0;
    let started = false;
    let visible = true;
    let pageVisible = typeof document === 'undefined' ? true : !document.hidden;
    let cyclesDone = 0;
    let idleId = 0;

    const clear = () => {
      window.clearTimeout(timer);
      timer = 0;
    };

    const canRun = () => started && visible && pageVisible;

    const schedule = (fn, ms) => {
      clear();
      timer = window.setTimeout(fn, ms);
    };

    const settle = () => {
      clear();
      node.textContent = list[list.length - 1] ?? initialText;
      setSettled(true);
    };

    const tick = () => {
      if (!canRun()) return;
      const currentText = list[textIndex % list.length] ?? '';

      if (phase === 'pausing') {
        phase = 'deleting';
        schedule(tick, deletingSpeed);
        return;
      }

      if (phase === 'typing') {
        if (charCount < currentText.length) {
          charCount += 1;
          node.textContent = currentText.slice(0, charCount);
          schedule(tick, typingSpeed);
        } else {
          // Finished typing a phrase. After configured cycles, settle on last.
          const isLast = textIndex % list.length === list.length - 1;
          if (isLast) cyclesDone += 1;
          const max = typeof maxCycles === 'number' ? maxCycles : Infinity;
          if (!loop || cyclesDone >= max) {
            settle();
            return;
          }
          phase = 'pausing';
          schedule(tick, pauseDuration);
        }
      } else {
        // deleting
        if (charCount > 0) {
          charCount -= 1;
          node.textContent = currentText.slice(0, charCount);
          schedule(tick, deletingSpeed);
        } else {
          const nextIndex = (textIndex + 1) % list.length;
          textIndex = nextIndex;
          phase = 'typing';
          schedule(tick, typingSpeed);
        }
      }
    };

    const resume = () => {
      if (!canRun() || timer) return;
      // Resume gently: if we were settled/paused mid-way, continue.
      schedule(tick, phase === 'typing' ? typingSpeed : deletingSpeed);
    };

    const start = () => {
      if (started) return;
      started = true;
      // Hold the complete first phrase briefly, then begin the cycle.
      phase = 'pausing';
      schedule(tick, pauseDuration);
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (!pageVisible) clear();
      else resume();
    };

    document.addEventListener('visibilitychange', onVisibility);

    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        visible = entries.some((e) => e.isIntersecting);
        if (!visible) clear();
        else resume();
      });
      io.observe(root);
    }

    const startAfterLoad = () => {
      const run = () => {
        if ('requestIdleCallback' in window) {
          idleId = window.requestIdleCallback(() => start(), { timeout: 1200 });
        } else {
          timer = window.setTimeout(start, 0);
        }
      };
      if (document.readyState === 'complete') {
        schedule(run, startDelay);
      } else {
        window.addEventListener(
          'load',
          () => {
            schedule(run, startDelay);
          },
          { once: true },
        );
      }
    };

    startAfterLoad();

    return () => {
      clear();
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      document.removeEventListener('visibilitychange', onVisibility);
      io?.disconnect();
    };
  }, [
    textsKey,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    loop,
    prefersReducedMotion,
    initialText,
    maxCycles,
    startDelay,
  ]);

  // Hide the cursor while typing: its moving glyph causes layout shifts.
  const showCursor = cursor && !prefersReducedMotion && settled;

  return (
    <span ref={rootRef} className={`text-type${className ? ` ${className}` : ''}`}>
      <span ref={textRef} className="text-type__text">
        {initialText}
      </span>
      {showCursor && (
        <span className="text-type__cursor" aria-hidden="true">
          {cursorChar}
        </span>
      )}
    </span>
  );
}
