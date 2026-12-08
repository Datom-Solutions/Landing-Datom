import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import csp from 'vite-plugin-csp';

// Content-Security-Policy used by the build-time <meta> tag. Keep this list in
// sync with the full response-header policy in `public/_headers`, which is the
// authoritative policy on Cloudflare Pages.
const contentSecurityPolicy = {
  'default-src': ["'self'"],
  'base-uri': ["'self'"],
  'object-src': ["'none'"],
  'script-src': ["'self'"],
  'style-src': [
    "'self'",
    "'unsafe-inline'",
    'https://api.fontshare.com',
    'https://fonts.googleapis.com',
  ],
  'font-src': ["'self'", 'data:', 'https://cdn.fontshare.com', 'https://fonts.gstatic.com'],
  'img-src': ["'self'", 'data:', 'blob:'],
  'media-src': ["'self'", 'blob:'],
  'connect-src': ["'self'"],
  'frame-src': ["'none'"],
  'worker-src': ["'self'", 'blob:'],
  'manifest-src': ["'self'"],
  'form-action': ["'self'", 'https://wa.me', 'https://api.whatsapp.com'],
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Inject a defence-in-depth CSP meta tag into the built HTML. The plugin
    // only runs for builds; the dev server stays usable with Vite's HMR.
    // Attribute hashing is disabled: it emits empty `*-src-attr` directives,
    // and the `style-src 'unsafe-inline'` allowance already covers inline
    // styles while scripts never use inline event attributes.
    csp(contentSecurityPolicy, {
      onDev: 'skip',
      hashEnabled: {
        'script-src-attr': false,
        'style-src-attr': false,
      },
    }),
  ],
  optimizeDeps: {
    exclude: ['three'],
  },
  build: {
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
