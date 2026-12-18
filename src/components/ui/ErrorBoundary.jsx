import { Component } from 'react';
import { CONTACT_EMAIL, WHATSAPP_RAW } from '../../config/contact.client';

/**
 * Keeps a runtime error from leaving an empty root element. The fallback is
 * intentionally static and dependency-free so contact routes stay reachable.
 */
export class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (globalThis.process?.env?.NODE_ENV !== 'production') {
      console.error('Datom UI fallback:', error, info);
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    const email = CONTACT_EMAIL;
    const wa = `https://wa.me/${WHATSAPP_RAW}?text=Hello%20Datom`;

    return (
      <main
        id="main-content"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem 1.25rem',
          background: '#0b111b',
          color: '#f6f8ff',
          fontFamily: 'system-ui, sans-serif',
          lineHeight: 1.6,
        }}
      >
        <div style={{ maxWidth: '38rem' }}>
          <p style={{ color: '#9db4d8', letterSpacing: '0.12em' }}>DATOM SOLUTIONS</p>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', margin: '0.5rem 0 1rem' }}>
            A temporary display issue
          </h1>
          <p style={{ color: '#c7d6ee' }}>
            The site could not finish rendering, but our work is still here. Reload the page, or
            reach us directly.
          </p>
          <p style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="/" style={{ color: '#a8c9ff' }}>
              Reload homepage
            </a>
            <button
              type="button"
              onClick={() => {
                window.location.href = `mailto:${email}`;
              }}
              style={{
                color: '#a8c9ff',
                background: 'none',
                border: 0,
                padding: 0,
                font: 'inherit',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Email Datom
            </button>
            <button
              type="button"
              onClick={() => window.open(wa, '_blank', 'noopener,noreferrer')}
              style={{
                color: '#a8c9ff',
                background: 'none',
                border: 0,
                padding: 0,
                font: 'inherit',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              WhatsApp
            </button>
          </p>
          <p style={{ marginTop: '1rem', color: '#9db4d8' }}>
            datom.solutions [at] gmail [dot] com
          </p>
        </div>
      </main>
    );
  }
}
