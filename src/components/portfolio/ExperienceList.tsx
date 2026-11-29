"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { experience } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import EntryCard from "./EntryCard";

export default function ExperienceList() {
  const { tr } = useLang();
  const texts = tr.portfolio.experience;

  return (
    <div className="space-y-6">
      {experience.map(({ id, tags, links }, i) => {
        const text = texts[id];
        return (
          <AnimateOnScroll key={id} delay={i * 120}>
            <EntryCard name={text.name} meta={text.meta} desc={text.desc} tags={tags} links={links} />
          </AnimateOnScroll>
        );
      })}
    </div>
  );
}
