"use client";

import type { MouseEvent } from "react";

type Props = {
  children: React.ReactNode;
  onSelect?: () => void;
};

const CLASSES =
  "shimmer-card card-glow rounded-xl border border-zinc-200 bg-zinc-50/80 p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700";

function trackCursor(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}

export default function Card({ children, onSelect }: Props) {
  if (!onSelect) {
    return (
      <article onMouseMove={trackCursor} className={CLASSES}>
        {children}
      </article>
    );
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      onMouseMove={trackCursor}
      className={`${CLASSES} cursor-pointer`}
    >
      {children}
    </article>
  );
}
