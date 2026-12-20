import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Content-Security-Policy is enforced via public/_headers response headers,
// which are authoritative on Cloudflare Pages. No build-time CSP meta tag
// is injected, to avoid policy conflicts that invalidate 'unsafe-inline'
// when vite-plugin-csp adds computed hashes to style-src.

// https://vite.dev/config/
export default defineConfig({
  optimizeDeps: {
    exclude: ['three'],
  },
  build: {
    // No source maps in production artifacts (security/perf).
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
            },
            {
              name: 'gsap-vendor',
              test: /node_modules[\\/](gsap|@gsap)[\\/]/,
            },
            {
              name: 'ogl-vendor',
              test: /node_modules[\\/]ogl[\\/]/,
            },
            {
              name: 'three-vendor',
              test: /node_modules[\\/]three[\\/]/,
            },
          ],
        },
      },
    },
  },
});
