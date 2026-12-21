"use client";

import { useCallback, useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { olympiadCatalog, olympiads, type Olympiad } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import { olympiadPreview } from "@/lib/archive";
import ArchiveLink from "./ArchiveLink";
import EntryCard from "./EntryCard";
import OlympiadModal from "./OlympiadModal";

const previews = olympiadCatalog.map(olympiadPreview);

export default function OlympiadList() {
  const { tr } = useLang();
  const texts = tr.portfolio.olympiads;
  const [selected, setSelected] = useState<Olympiad | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="space-y-6">
        {olympiads.map((olympiad) => {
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

      <ArchiveLink tab="olympiads" previews={previews} />

      {selected && <OlympiadModal olympiad={selected} onClose={close} />}
    </>
  );
}
