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

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./TextType.css";

export function TextType({
  texts = [],
  typingSpeed = 80,
  deletingSpeed = 45,
  pauseDuration = 2200,
  loop = true,
  className = "",
  cursor = true,
  cursorChar = "|",
}) {
  const prefersReducedMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(
    prefersReducedMotion ? (texts[0] ?? "") : ""
  );

  const timerRef = useRef(null);

  // Stable callback — the recursive scheduler lives entirely inside setTimeout
  const startAnimation = useCallback(() => {
    let textIndex = 0;
    let charCount = 0;
    let phase = "typing"; // "typing" | "deleting"

    const tick = () => {
      const currentText = texts[textIndex] ?? "";

      if (phase === "typing") {
        if (charCount < currentText.length) {
          charCount += 1;
          setDisplayed(currentText.slice(0, charCount));
          timerRef.current = setTimeout(tick, typingSpeed);
        } else {
          // Pause before deleting
          timerRef.current = setTimeout(() => {
            phase = "deleting";
            tick();
          }, pauseDuration);
        }
      } else {
        // deleting
        if (charCount > 0) {
          charCount -= 1;
          setDisplayed(currentText.slice(0, charCount));
          timerRef.current = setTimeout(tick, deletingSpeed);
        } else {
          // Move to next text
          const nextIndex = (textIndex + 1) % texts.length;
          if (!loop && nextIndex === 0) return;
          textIndex = nextIndex;
          phase = "typing";
          timerRef.current = setTimeout(tick, typingSpeed);
        }
      }
    };

    timerRef.current = setTimeout(tick, typingSpeed);
  }, [texts, typingSpeed, deletingSpeed, pauseDuration, loop]);

  useEffect(() => {
    if (!texts.length || prefersReducedMotion) return undefined;
    startAnimation();
    return () => clearTimeout(timerRef.current);
  }, [startAnimation, texts.length, prefersReducedMotion]);

  const showCursor = cursor && !prefersReducedMotion;

  return (
    <span className={`text-type${className ? ` ${className}` : ""}`}>
      <span className="text-type__text">{displayed}</span>
      {showCursor && (
        <span className="text-type__cursor" aria-hidden="true">
          {cursorChar}
        </span>
      )}
    </span>
  );
}
