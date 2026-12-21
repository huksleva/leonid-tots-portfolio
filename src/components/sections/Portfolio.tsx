"use client";

import { useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import CourseList from "@/components/portfolio/CourseList";
import ExperienceList from "@/components/portfolio/ExperienceList";
import OlympiadList from "@/components/portfolio/OlympiadList";
import ProjectList from "@/components/portfolio/ProjectList";
import SportLink from "@/components/sport/SportLink";
import { useLang } from "@/contexts/LanguageContext";
import type { PortfolioTab } from "@/data/portfolio";
import { PORTFOLIO_TABS, tabFromHash } from "@/lib/archive";

const PANELS = {
  projects: ProjectList,
  olympiads: OlympiadList,
  courses: CourseList,
  experience: ExperienceList,
};

const neverChanges = () => () => {};

const tabId = (id: PortfolioTab) => `portfolio-tab-${id}`;
const panelId = (id: PortfolioTab) => `portfolio-panel-${id}`;

export default function Portfolio() {
  const { tr } = useLang();
  const p = tr.portfolio;
  // Unknown on the server: the address of a visitor returning from a full list picks the tab.
  const [picked, setPicked] = useState<PortfolioTab | null>(null);
  const hydrated = useSyncExternalStore(neverChanges, () => true, () => false);
  if (hydrated && picked === null) setPicked(tabFromHash(location.hash) ?? "projects");
  const active = picked ?? "projects";
  // Fade only panels the visitor switched to, not the one rendered on load.
  const [switched, setSwitched] = useState(false);
  const tabRefs = useRef<Partial<Record<PortfolioTab, HTMLButtonElement>>>({});

  const selectTab = (id: PortfolioTab) => {
    setPicked(id);
    setSwitched(true);
  };

  const focusTab = (index: number) => {
    const next = PORTFOLIO_TABS[(index + PORTFOLIO_TABS.length) % PORTFOLIO_TABS.length];
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: PORTFOLIO_TABS.length - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    focusTab(moves[e.key]);
  };

  // Until the tab is known all panels are rendered and CSS shows one of them (see archive.css).
  const panels = picked === null ? PORTFOLIO_TABS : [picked];

  return (
    <section id="portfolio" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <AnimateOnScroll>
          <h2 className="mb-8 font-mono text-sm uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            {p.title}
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100} className="mb-8 flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label={p.tabsLabel}
            className="flex w-full flex-wrap gap-1 rounded-lg border border-zinc-300/70 bg-zinc-200/60 p-1 dark:border-zinc-800 dark:bg-zinc-900/60 sm:inline-flex sm:w-auto"
          >
            {PORTFOLIO_TABS.map((id, index) => {
              const selected = id === active;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    if (el) tabRefs.current[id] = el;
                  }}
                  id={tabId(id)}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={panelId(id)}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(id)}
                  onKeyDown={(e) => onKeyDown(e, index)}
                  className={`flex-auto whitespace-nowrap rounded-md px-1.5 py-1.5 text-xs transition-colors sm:flex-none sm:px-4 sm:text-sm ${
                    selected
                      ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {p.tabs[id]}
                </button>
              );
            })}
          </div>
          <SportLink />
        </AnimateOnScroll>

        <div>
          {panels.map((id) => {
            const Panel = PANELS[id];
            return (
              <div
                key={id}
                id={panelId(id)}
                role="tabpanel"
                aria-labelledby={tabId(id)}
                className="portfolio-panel"
                data-pending={picked === null ? "" : undefined}
                // Opacity only and no lasting fill: a leftover transform would break the fixed modal inside.
                style={switched ? { animation: "fadeIn 0.3s ease backwards" } : undefined}
              >
                <Panel />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
