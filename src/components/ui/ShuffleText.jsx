import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#/<>*+";

/**
 * Cycles through `texts`, scrambling the characters before each new phrase
 * settles. Runs once after `delay`, then every `interval`. Static for
 * reduced-motion users.
 */
export function ShuffleText({
  texts,
  chars = DEFAULT_CHARS,
  delay = 2200,
  interval = 5200,
  className = "",
}) {
  const [display, setDisplay] = useState(texts[0] ?? "");
  const [currentIndex, setCurrentIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const timers = useRef([]);

  useEffect(() => {
    if (reducedMotion || texts.length < 2) return undefined;

    let cancelled = false;
    let currentIndex = 0;
    const clearTimers = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    const run = () => {
      if (cancelled) return;
      const nextIndex = (currentIndex + 1) % texts.length;
      const next = texts[nextIndex];
      const totalFrames = 24;
      let frame = 0;

      const step = () => {
        if (cancelled) return;
        frame += 1;

        if (frame >= totalFrames) {
          setDisplay(next);
          currentIndex = nextIndex;
          setCurrentIndex(nextIndex);
          timers.current.push(setTimeout(run, interval));
          return;
        }

        const settled = Math.floor((frame / totalFrames) * next.length);
        const scrambled = [...next]
          .map((char, index) =>
            char === " " || index < settled
              ? char
              : chars[Math.floor(Math.random() * chars.length)]
          )
          .join("");

        setDisplay(scrambled);
        timers.current.push(setTimeout(step, 55));
      };

      step();
    };

    timers.current.push(setTimeout(run, delay));

    return () => {
      cancelled = true;
      clearTimers();
    };
  }, [texts, chars, delay, interval, reducedMotion]);

  return (
    <span className={className}>
      <span className="sr-only">{texts[currentIndex]}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
