"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { type Lang, t } from "@/lib/translations";

const STORAGE_KEY = "lang";
const DEFAULT_LANG: Lang = "ru";

type LanguageContextValue = {
  lang: Lang;
  toggle: () => void;
  tr: (typeof t)[Lang];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" || saved === "ru" ? saved : DEFAULT_LANG;
}

function getServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

function saveLang(next: Lang) {
  localStorage.setItem(STORAGE_KEY, next);
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // The server (static export) always renders DEFAULT_LANG; on the client React
  // switches to the saved language right after hydration without a mismatch.
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () => saveLang(lang === "en" ? "ru" : "en");

  return (
    <LanguageContext.Provider value={{ lang, toggle, tr: t[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
