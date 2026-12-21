"use client";

import { useCallback, useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { olympiadCatalog, olympiads, type Olympiad } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import EntryCard from "./EntryCard";
import OlympiadModal from "./OlympiadModal";
import "./projectArchive.css";

export default function OlympiadList() {
  const { tr } = useLang();
  const texts = tr.portfolio.olympiads;
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? olympiadCatalog : olympiads;
  const [selected, setSelected] = useState<Olympiad | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="space-y-6">
        {shown.map((olympiad) => {
          const text = texts[olympiad.id];
          return (
            <AnimateOnScroll key={olympiad.id}>
              <EntryCard
                name={text.name}
                meta={text.meta}
                desc={text.desc}
                badge={text.result}
                highlight={olympiad.prize}
                tags={olympiad.tags}
                links={olympiad.links}
                onSelect={() => setSelected(olympiad)}
              />
            </AnimateOnScroll>
          );
        })}
      </div>

      {olympiadCatalog.length > olympiads.length && (
        <AnimateOnScroll className="mt-6">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
            className="project-archive-trigger w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500"
          >
            {tr.portfolio.allOlympiads} ({olympiadCatalog.length})
            <span
              aria-hidden="true"
              className={`ml-auto motion-safe:transition-transform ${expanded ? "rotate-180" : ""}`}
            >
              ↓
            </span>
          </button>
        </AnimateOnScroll>
      )}

      {selected && <OlympiadModal olympiad={selected} onClose={close} />}
    </>
  );
}
