"use client";

import ExternalLinks from "@/components/portfolio/ExternalLinks";
import { useLang } from "@/contexts/LanguageContext";
import { courses } from "@/data/courses";

/** Finished courses; a part of the skills section, which reveals the [data-reveal] items. */
export default function Courses() {
  const { tr } = useLang();
  const { title, items } = tr.skills.courses;

  return (
    <div className="mt-12">
      <h3 data-reveal="" className="mb-3 text-xs text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
        {title}
      </h3>
      <ul className="grid gap-4 sm:grid-cols-2">
        {courses.map(({ id, links }) => {
          const { name, meta, result } = items[id];
          return (
            <li
              key={id}
              data-reveal=""
              className="flex flex-col rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50"
            >
              <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">{name}</h4>
              <p className="mt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">{meta}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                <span className="text-sm text-zinc-700 dark:text-zinc-400">{result}</span>
                <ExternalLinks links={links} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
