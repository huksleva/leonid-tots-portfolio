"use client";

import { useLang } from "@/contexts/LanguageContext";
import { experienceCatalog } from "@/data/portfolio";
import ArchivePage from "./ArchivePage";

export default function ExperienceArchive() {
  const { tr } = useLang();
  const items = experienceCatalog.map(({ id, links }) => {
    const text = tr.portfolio.experience[id];
    return { id, ...text, preview: { label: text.name[0] }, links };
  });

  return <ArchivePage tab="experience" items={items} />;
}
