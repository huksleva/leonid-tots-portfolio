"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const STORAGE_KEY = "theme";

type Theme = "dark" | "light";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

const listeners = new Set<() => void>();

/** Same rule as the <head> script in layout.tsx: dark unless light was saved. */
function getSnapshot(): Theme {
  return localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

/**
 * The class is set here and not in an effect: during hydration the theme is
 * still the server's "dark", and an effect would flash it on a light page.
 */
function applyTheme() {
  document.documentElement.classList.toggle("dark", getSnapshot() === "dark");
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // The theme was changed in another tab.
  window.addEventListener("storage", applyTheme);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", applyTheme);
  };
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // The server (static export) always renders the dark theme; on the client React
  // switches to the saved one right after hydration without a mismatch.
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    localStorage.setItem(STORAGE_KEY, theme === "dark" ? "light" : "dark");
    applyTheme();
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
