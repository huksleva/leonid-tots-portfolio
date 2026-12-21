"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLang } from "@/contexts/LanguageContext";
import { courseCatalog, courses } from "@/data/portfolio";
import ArchiveLink from "./ArchiveLink";
import EntryCard from "./EntryCard";

const previews = courseCatalog.map(({ tags }) => ({ label: tags[0] }));

export default function CourseList() {
  const { tr } = useLang();
  const texts = tr.portfolio.courses;

  return (
    <>
      <div className="space-y-6">
        {courses.map(({ id, tags, links }) => {
          const text = texts[id];
          return (
            <AnimateOnScroll key={id}>
              <EntryCard name={text.name} meta={text.meta} desc={text.desc} badge={text.result} tags={tags} links={links} />
            </AnimateOnScroll>
          );
        })}
      </div>

      <ArchiveLink tab="courses" previews={previews} />
    </>
  );
}
