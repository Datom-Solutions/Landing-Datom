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
}) {
  const prefersReducedMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(prefersReducedMotion ? (texts[0] ?? '') : '');

  // Key the animation on the text *content*, not array identity: callers
  // pass inline arrays (new identity on every render), and restarting on
  // identity change reset typing mid-word — visible as the partial text
  // deleting itself and retyping from the start.
  const textsKey = texts.join('');
  const textsRef = useRef(texts);

  // Sync ref in an effect (declared first so it runs before the
  // animation effect below whenever the texts content changes).
  useEffect(() => {
    textsRef.current = texts;
  });

  useEffect(() => {
    if (!textsRef.current.length || prefersReducedMotion) return undefined;

    setDisplayed('');
    let textIndex = 0;
    let charCount = 0;
    let phase = 'typing'; // "typing" | "deleting"
    let timer;

    const tick = () => {
      const list = textsRef.current;
      const currentText = list[textIndex % list.length] ?? '';

      if (phase === 'typing') {
        if (charCount < currentText.length) {
          charCount += 1;
          setDisplayed(currentText.slice(0, charCount));
          timer = setTimeout(tick, typingSpeed);
        } else {
          // Pause before deleting
          timer = setTimeout(() => {
            phase = 'deleting';
            tick();
          }, pauseDuration);
        }
      } else {
        // deleting
        if (charCount > 0) {
          charCount -= 1;
          setDisplayed(currentText.slice(0, charCount));
          timer = setTimeout(tick, deletingSpeed);
        } else {
          // Move to next text
          const nextIndex = (textIndex + 1) % list.length;
          if (!loop && nextIndex === 0) return;
          textIndex = nextIndex;
          phase = 'typing';
          timer = setTimeout(tick, typingSpeed);
        }
      }
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [textsKey, typingSpeed, deletingSpeed, pauseDuration, loop, prefersReducedMotion]);

  const showCursor = cursor && !prefersReducedMotion;

  return (
    <span className={`text-type${className ? ` ${className}` : ''}`}>
      <span className="text-type__text">{displayed}</span>
      {showCursor && (
        <span className="text-type__cursor" aria-hidden="true">
          {cursorChar}
        </span>
      )}
    </span>
  );
}
