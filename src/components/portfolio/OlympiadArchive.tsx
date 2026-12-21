"use client";

import { useCallback, useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { olympiadCatalog, type Olympiad } from "@/data/portfolio";
import { olympiadPreview } from "@/lib/archive";
import ArchivePage from "./ArchivePage";
import OlympiadModal from "./OlympiadModal";

export default function OlympiadArchive() {
  const { tr } = useLang();
  const [selected, setSelected] = useState<Olympiad | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const items = olympiadCatalog.map((olympiad) => {
    const { name, result, meta, desc } = tr.portfolio.olympiads[olympiad.id];
    return {
      id: olympiad.id,
      name,
      meta: `${result} · ${meta}`,
      desc,
      preview: olympiadPreview(olympiad),
      links: olympiad.links,
      onSelect: () => setSelected(olympiad),
    };
  });

  return (
    <ArchivePage tab="olympiads" items={items}>
      {selected && <OlympiadModal olympiad={selected} onClose={close} />}
    </ArchivePage>
  );
}
