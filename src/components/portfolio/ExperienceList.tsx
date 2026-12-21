"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { experience, experienceCatalog } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import ArchiveLink from "./ArchiveLink";
import EntryCard from "./EntryCard";

export default function ExperienceList() {
  const { tr } = useLang();
  const texts = tr.portfolio.experience;

  return (
    <>
      <div className="space-y-6">
        {experience.map(({ id, tags, links }) => {
          const text = texts[id];
          return (
            <AnimateOnScroll key={id}>
              <EntryCard name={text.name} meta={text.meta} desc={text.desc} tags={tags} links={links} />
            </AnimateOnScroll>
          );
        })}
      </div>

      <ArchiveLink tab="experience" previews={experienceCatalog.map(({ id }) => ({ label: texts[id].name[0] }))} />
    </>
  );
}
