import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import csp from 'vite-plugin-csp';

import { cloudflare } from '@cloudflare/vite-plugin';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    cloudflare(),
    csp({
      policies: {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
        'style-src': [
          "'self'",
          "'unsafe-inline'",
          'https://api.fontshare.com',
          'https://cdn.fontshare.com',
          'https://fonts.googleapis.com',
          'https://fonts.gstatic.com',
        ],
        'font-src': [
          "'self'",
          'data:',
          'https://api.fontshare.com',
          'https://cdn.fontshare.com',
          'https://fonts.gstatic.com',
        ],
        'img-src': ["'self'", 'data:', 'https:'],
        'connect-src': ["'self'", 'https://wa.me'],
        'frame-ancestors': ["'self'"],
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
