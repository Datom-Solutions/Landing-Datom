import { useState, useEffect } from 'react';
import { ThemeContext } from './themeContextDef';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('datom-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Fallback if localStorage or matchMedia unavailable
    }
    return 'dark';
  });

  useEffect(() => {
    try {
      localStorage.setItem('datom-theme', theme);
    } catch {
      // Ignore storage write issues
    }
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
}
