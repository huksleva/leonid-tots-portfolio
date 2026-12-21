"use client";

import { useEffect, useRef } from "react";
import { useLang } from "@/contexts/LanguageContext";

type Props = {
  labelledBy: string;
  onClose: () => void;
  /** Size and overflow of the dialog box. */
  className: string;
  children: React.ReactNode;
};

function useBodyScrollLock() {
  useEffect(() => {
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.overflow = "hidden";
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.width = "100%";
    return () => {
      style.overflow = "";
      style.position = "";
      style.top = "";
      style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, []);
}

/** Dialog over a dimmed backdrop: closes on Escape, backdrop click or the close button. */
export default function Modal({ labelledBy, onClose, className, children }: Props) {
  const { tr } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    // Opened with a mouse, the opener had no outline; closing on Escape must not add one.
    // focusVisible is not in TypeScript's DOM types yet.
    const restoreOptions: FocusOptions & { focusVisible: boolean } = {
      focusVisible: previouslyFocused?.matches(":focus-visible") ?? false,
    };
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus(restoreOptions);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
        style={{ animation: "fadeIn 0.2s ease both" }}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`relative max-h-full rounded-2xl bg-white shadow-2xl dark:bg-zinc-900 ${className}`}
        style={{ animation: "fadeUp 0.25s ease both" }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label={tr.portfolio.close}
          className="absolute top-3 right-3 z-10 rounded-full bg-white/80 p-1.5 text-zinc-600 backdrop-blur transition-colors hover:text-zinc-900 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        {children}
      </div>
    </div>
  );
}
