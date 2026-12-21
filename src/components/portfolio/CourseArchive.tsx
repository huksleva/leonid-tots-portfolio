"use client";

import { useLang } from "@/contexts/LanguageContext";
import { courseCatalog } from "@/data/portfolio";
import ArchivePage from "./ArchivePage";

export default function CourseArchive() {
  const { tr } = useLang();
  const items = courseCatalog.map(({ id, tags, links }) => {
    const { name, result, meta, desc } = tr.portfolio.courses[id];
    return { id, name, meta: `${result} · ${meta}`, desc, preview: { label: tags[0] }, links };
  });

  return <ArchivePage tab="courses" items={items} />;
}
