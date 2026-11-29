"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLang } from "@/contexts/LanguageContext";

export default function ExperiencePanel() {
  const { tr } = useLang();
  const e = tr.portfolio.experience;

  return (
    <AnimateOnScroll>
      <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-12 text-center dark:border-zinc-700">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{e.emptyTitle}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {e.emptyText}
        </p>
        <a
          href="#contacts"
          className="mt-6 inline-flex rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
        >
          {e.emptyCta}
        </a>
      </div>
    </AnimateOnScroll>
  );
}
