import { useReducedMotion } from '../../hooks/useReducedMotion';
import './BlurInText.css';

/**
 * Calm heading reveal via the shared CSS `[data-reveal]` system:
 * hidden before first paint (scripting-only CSS), then a soft
 * fade + de-blur + short rise when scrolled into view. No GSAP
 * flash/pop, and no-JS/reduced-motion visitors just see the text.
 */
export function BlurInText({ text, className = '', delay = 0, as: Tag = 'span' }) {
  const reducedMotion = useReducedMotion();

  const animated = !reducedMotion;

  return (
    <Tag
      className={`reveal-text ${className}`.trim()}
      data-reveal={animated ? 'fade' : undefined}
      style={animated && delay ? { '--reveal-delay': `${delay * 1000}ms` } : undefined}
    >
      {text}
    </Tag>
  );
}
