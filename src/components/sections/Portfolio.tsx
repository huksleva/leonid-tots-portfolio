"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import ExperienceList from "@/components/portfolio/ExperienceList";
import OlympiadList from "@/components/portfolio/OlympiadList";
import ProjectList from "@/components/portfolio/ProjectList";
import SportLink from "@/components/sport/SportLink";
import { useLang } from "@/contexts/LanguageContext";

const TABS = [
  { id: "projects", Panel: ProjectList },
  { id: "olympiads", Panel: OlympiadList },
  { id: "experience", Panel: ExperienceList },
] as const;

type TabId = (typeof TABS)[number]["id"];

const tabId = (id: TabId) => `portfolio-tab-${id}`;
const panelId = (id: TabId) => `portfolio-panel-${id}`;

export default function Portfolio() {
  const { tr } = useLang();
  const p = tr.portfolio;
  const [active, setActive] = useState<TabId>("projects");
  // Fade only panels the visitor switched to, not the one rendered on load.
  const [switched, setSwitched] = useState(false);
  const tabRefs = useRef<Partial<Record<TabId, HTMLButtonElement>>>({});

  const selectTab = (id: TabId) => {
    setActive(id);
    setSwitched(true);
  };

  const focusTab = (index: number) => {
    const next = TABS[(index + TABS.length) % TABS.length].id;
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const moves: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: TABS.length - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    focusTab(moves[e.key]);
  };

  const { Panel } = TABS.find((tab) => tab.id === active) ?? TABS[0];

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
            className="flex w-full gap-1 rounded-lg border border-zinc-300/70 bg-zinc-200/60 p-1 dark:border-zinc-800 dark:bg-zinc-900/60 sm:inline-flex sm:w-auto"
          >
            {TABS.map(({ id }, index) => {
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
                  className={`flex-1 whitespace-nowrap rounded-md px-3 py-1.5 text-sm transition-colors sm:flex-none sm:px-4 ${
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

        <div
          key={active}
          id={panelId(active)}
          role="tabpanel"
          aria-labelledby={tabId(active)}
          // Opacity only and no lasting fill: a leftover transform would break the fixed modal inside.
          style={switched ? { animation: "fadeIn 0.3s ease backwards" } : undefined}
        >
          <Panel />
        </div>
      </div>
    </section>
  );
}
