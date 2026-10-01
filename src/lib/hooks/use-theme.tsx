'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

type ThemeContextType = {
  isDarkMode: boolean;
  toggle: () => void;
  enableDarkMode: () => void;
  disableDarkMode: () => void;
};

// ─── Context ──────────────────────────────────────────────────────────────────

const ThemeContext = createContext<ThemeContextType>({
  isDarkMode: false,
  toggle:         () => {},
  enableDarkMode: () => {},
  disableDarkMode:() => {},
});

// ─── Helpers ──────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'darkMode';

const getInitialTheme = (): boolean => {
  if (typeof window === 'undefined') return false;

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored !== null) {
    try {
      return JSON.parse(stored);
    } catch (_error) {
      // Fallback to prefers-color-scheme if stored value is invalid JSON
    }
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const applyTheme = (dark: boolean) => {
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dark));
};

// ─── Provider ─────────────────────────────────────────────────────────────────

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(getInitialTheme);

  // Sync to DOM + storage whenever state changes
  useEffect(() => {
    applyTheme(isDarkMode);
  }, [isDarkMode]);

  // Listen for system preference changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      // Only follow system if user hasn't set a manual preference
      if (localStorage.getItem(STORAGE_KEY) === null) {
        setIsDarkMode(e.matches);
      }
    };

    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  const toggle          = useCallback(() => setIsDarkMode((p) => !p), []);
  const enableDarkMode  = useCallback(() => setIsDarkMode(true),      []);
  const disableDarkMode = useCallback(() => setIsDarkMode(false),     []);

  return (
    <ThemeContext.Provider
      value={{ isDarkMode, toggle, enableDarkMode, disableDarkMode }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}