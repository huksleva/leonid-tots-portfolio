"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { olympiads } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import EntryCard from "./EntryCard";

export default function OlympiadList() {
  const { tr } = useLang();
  const texts = tr.portfolio.olympiads;

  return (
    <div className="space-y-6">
      {olympiads.map(({ id, tags, links, prize }, i) => {
        const text = texts[id];
        return (
          <AnimateOnScroll key={id} delay={i * 120}>
            <EntryCard
              name={text.name}
              meta={text.meta}
              desc={text.desc}
              badge={text.result}
              highlight={prize}
              tags={tags}
              links={links}
            />
          </AnimateOnScroll>
        );
      })}
    </div>
  );
}
