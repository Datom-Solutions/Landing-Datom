import { useState } from 'react';

// Detecting WebGL is relatively expensive and the answer cannot change while
// the page is open, so probe once for the whole app.
let cachedAvailability;

/**
 * Feature-detect WebGL/WebGL2 without leaving a probe context alive. Browsers
 * limit the number of live contexts, so the probe is explicitly released.
 */
export function detectWebGL() {
  if (cachedAvailability !== undefined) return cachedAvailability;

  if (typeof document === 'undefined') {
    cachedAvailability = false;
    return cachedAvailability;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    cachedAvailability = Boolean(gl);
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    cachedAvailability = false;
  }

  return cachedAvailability;
}

/**
 * True when the browser can create a WebGL context. Components that need
 * WebGL can render a static fallback instead of failing noisily on devices
 * without GPU acceleration.
 */
export function useWebGLAvailable() {
  const [available] = useState(detectWebGL);
  return available;
}
