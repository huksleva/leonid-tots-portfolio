"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { olympiads } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import Card from "./Card";
import ExternalLinks from "./ExternalLinks";
import FeaturedBadge from "./FeaturedBadge";
import TagList from "./TagList";

const RESULT_PLAIN =
  "rounded-full border border-zinc-300 px-2.5 py-0.5 text-xs text-zinc-500 dark:border-zinc-700 dark:text-zinc-400";

export default function OlympiadList() {
  const { tr } = useLang();
  const texts = tr.portfolio.olympiads;

  return (
    <div className="space-y-6">
      {olympiads.map((olympiad, i) => {
        const text = texts[olympiad.id];
        return (
          <AnimateOnScroll key={olympiad.id} delay={i * 120}>
            <Card>
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{text.name}</h3>
                    {olympiad.prize ? (
                      <FeaturedBadge>{text.result}</FeaturedBadge>
                    ) : (
                      <span className={RESULT_PLAIN}>{text.result}</span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs text-zinc-400 dark:text-zinc-500">{text.meta}</p>
                </div>
                <ExternalLinks links={olympiad.links} className="relative z-10 shrink-0" />
              </div>
              <p className="mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{text.desc}</p>
              <TagList tags={olympiad.tags} />
            </Card>
          </AnimateOnScroll>
        );
      })}
    </div>
  );
}
