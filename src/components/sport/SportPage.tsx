"use client";

import { useCallback, useState, type MouseEvent } from "react";
import { allAchievements, sportCups, sportRanks, sportTeams, type SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { previousIsHome } from "@/lib/sportNavigation";
import { formatLocation } from "@/lib/sportSort";
import CupGallery from "./CupGallery";
import RankBoard from "./RankBoard";
import ScanModal from "./ScanModal";
import SportBoard from "./SportBoard";
import TeamBoard from "./TeamBoard";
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

const VIEWS = { all: allAchievements, teams: sportTeams, cups: sportCups, ranks: sportRanks };
type View = keyof typeof VIEWS;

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
  const { title, back, caption, views, achievements, cities } = tr.sport;
  const [selected, setSelected] = useState<SportAchievement | null>(null);
  const close = useCallback(() => setSelected(null), []);
  // null until the visitor picks a view: all results show, with the opening animation.
  const [picked, setPicked] = useState<View | null>(null);
  const view = picked ?? "all";

  const scanTexts = ({ id, year, ...location }: SportAchievement) => {
    const { competition, detail } = achievements[id];
    return {
      title: year === null ? competition : `${competition} · ${year}`,
      subtitle: [formatLocation(location, cities), detail].filter((part) => part !== null).join(" · "),
    };
  };

  return (
    <main id="main-content" className="sport-page">
      <div className="sport-inner">
        {/* A plain <a>: the circle needs a cross-document navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/#portfolio" onClick={returnHome} className="sport-back">
          {back}
        </a>
        <div className="sport-heading">
          <h1 className="sport-title">{title}</h1>
          <div role="group" aria-label={views.label} className="sport-views">
            {(["all", "teams", "cups", "ranks"] as const).map((name) => (
              <button key={name} type="button" className="sport-view" aria-pressed={view === name} onClick={() => setPicked(name)}>
                {views[name]} <span className="sport-count">{VIEWS[name].length}</span>
              </button>
            ))}
          </div>
        </div>
        {view === "all" && (
          <SportBoard
            achievements={allAchievements}
            caption={caption}
            startDelay={CIRCLE_DELAY}
            changed={picked !== null}
            onSelect={setSelected}
          />
        )}
        {view === "teams" && <TeamBoard />}
        {view === "cups" && <CupGallery />}
        {view === "ranks" && <RankBoard />}
      </div>
      {selected && <ScanModal {...scanTexts(selected)} images={selected.images} onClose={close} />}
    </main>
  );
}
