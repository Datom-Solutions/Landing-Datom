import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { ErrorBoundary } from './components/ui/ErrorBoundary.jsx';
import { detectLiteMode } from './hooks/usePerformanceMode.js';

// Set the performance tier before the first paint so lightweight CSS wins the
// first frame on phones and WebKit/Safari.
document.documentElement.dataset.perf = detectLiteMode() ? 'light' : 'full';

createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    <StrictMode>
      <App />
    </StrictMode>
  </ErrorBoundary>,
);
