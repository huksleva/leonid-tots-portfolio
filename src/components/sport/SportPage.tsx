"use client";

import { useCallback, useState, type MouseEvent } from "react";
import type { SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { previousIsHome } from "@/lib/sportNavigation";
import ScanModal from "./ScanModal";
import SportBoard from "./SportBoard";
import "./sport.css";

// The Navigation API is not in TypeScript's DOM types yet; only what is used here.
type NavigationLike = {
  currentEntry: { index: number } | null;
  entries(): { url: string | null }[];
};

function previousEntryUrl(): string | undefined {
  const navigation = (window as Window & { navigation?: NavigationLike }).navigation;
  const index = navigation?.currentEntry?.index;
  if (!navigation || index === undefined || index < 1) return undefined;
  return navigation.entries()[index - 1]?.url ?? undefined;
}

/**
 * Goes back in history when the previous entry is the home page, so its scroll
 * position and the circle's target stay put. Otherwise (a new tab, a direct
 * visit, no Navigation API) the link navigates as usual.
 */
function returnHome(e: MouseEvent<HTMLAnchorElement>) {
  if (!previousIsHome(previousEntryUrl(), location.origin)) return;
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
