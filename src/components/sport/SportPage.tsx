"use client";

import { useCallback, useState, type MouseEvent } from "react";
import type { SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import ScanModal from "./ScanModal";
import SportBoard from "./SportBoard";
import "./sport.css";

/** Goes back in history when the visitor came from the home page, so its scroll position and the circle's target stay put. */
function returnHome(e: MouseEvent<HTMLAnchorElement>) {
  if (!document.referrer) return;
  const from = new URL(document.referrer);
  if (from.origin !== location.origin || from.pathname !== "/") return;
  e.preventDefault();
  history.back();
}

export default function SportPage() {
  const { tr } = useLang();
  const { title, back } = tr.sport;
  const [selected, setSelected] = useState<SportAchievement | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <main id="main-content" className="sport-page">
      <div className="sport-inner">
        {/* A plain <a>: the circle needs a cross-document navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/#portfolio" onClick={returnHome} className="sport-back">
          {back}
        </a>
        <h1 className="sport-title">{title}</h1>
        <SportBoard onSelect={setSelected} />
      </div>
      {selected && <ScanModal achievement={selected} onClose={close} />}
    </main>
  );
}
