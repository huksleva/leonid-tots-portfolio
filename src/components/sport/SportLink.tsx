"use client";

import type { MouseEvent } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { SPORT_ORIGIN_KEY, SPORT_TRANSITION_KEY, type SportTransitionRecord } from "@/lib/sportTransition";
import "./sport.css";

/** Link to /sport; remembers its centre so the circle transition grows out of it. */
export default function SportLink() {
  const { tr } = useLang();

  const rememberOrigin = (e: MouseEvent<HTMLAnchorElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.round(box.left + box.width / 2);
    const y = Math.round(box.top + box.height / 2);
    const record: SportTransitionRecord = { direction: "enter", x, y, at: Date.now() };
    sessionStorage.setItem(SPORT_TRANSITION_KEY, JSON.stringify(record));
    sessionStorage.setItem(SPORT_ORIGIN_KEY, JSON.stringify({ x, y }));
  };

  return (
    // eslint-disable-next-line @next/next/no-html-link-for-pages -- the circle needs a cross-document navigation, as the full lists do.
    <a
      href="/sport"
      onClick={rememberOrigin}
      className="rounded-md bg-zinc-900 px-4 py-1.5 text-sm font-medium whitespace-nowrap text-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 sm:ml-auto dark:bg-white dark:text-zinc-900"
    >
      {tr.sport.button}
    </a>
  );
}
