"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { mainAchievements, otherAchievements, type SportAchievement } from "@/data/sport";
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

// The board starts flipping once the circle has covered the screen.
const CIRCLE_DELAY = 400;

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
  const { title, back, caption, showAll, hideAll, otherTitle } = tr.sport;
  const [selected, setSelected] = useState<SportAchievement | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const [allOpen, setAllOpen] = useState(false);
  const allRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!allOpen) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    allRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }, [allOpen]);

  return (
    <main id="main-content" className="sport-page">
      <div className="sport-inner">
        {/* A plain <a>: the circle needs a cross-document navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/#portfolio" onClick={returnHome} className="sport-back">
          {back}
        </a>
        <h1 className="sport-title">{title}</h1>
        <SportBoard achievements={mainAchievements} caption={caption} startDelay={CIRCLE_DELAY} onSelect={setSelected} />
        <button
          type="button"
          className="sport-all-button"
          aria-expanded={allOpen}
          aria-controls="all-achievements"
          onClick={() => setAllOpen((open) => !open)}
        >
          {allOpen ? hideAll : `${showAll} (+${otherAchievements.length})`}
        </button>
        <section id="all-achievements" ref={allRef} hidden={!allOpen} aria-labelledby="all-achievements-title">
          <h2 id="all-achievements-title" className="sport-subtitle">
            {otherTitle}
          </h2>
          {allOpen && <SportBoard achievements={otherAchievements} caption={otherTitle} onSelect={setSelected} />}
        </section>
      </div>
      {selected && <ScanModal achievement={selected} onClose={close} />}
    </main>
  );
}
