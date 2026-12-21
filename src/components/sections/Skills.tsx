"use client";

import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLang } from "@/contexts/LanguageContext";
import { skillGroups, type Skill } from "@/data/skills";
import { formatDuration } from "@/lib/duration";
import Courses from "./Courses";
import useSectionReveal from "./useSectionReveal";

const CHIP_COMFORTABLE =
  "rounded-md border border-zinc-200 bg-white px-3 py-1 text-sm text-zinc-800 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200";
const CHIP_LEARNING =
  "rounded-md border border-zinc-300 px-3 py-1 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400";

export default function Skills() {
  const { tr, lang } = useLang();
  const s = tr.skills;
  const section = useSectionReveal();

  const label = (skill: Skill) => ("nameKey" in skill ? s.names[skill.nameKey] : skill.name);

  return (
    <section ref={section} id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <AnimateOnScroll>
          <div className="mb-12 flex items-baseline justify-between">
            <h2 className="text-sm font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase">{s.title}</h2>
            <div className="flex items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full bg-zinc-700 dark:bg-zinc-300" />
                {s.comfortable}
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-2 w-2 rounded-full border border-zinc-500" />
                {s.learning}
              </span>
            </div>
          </div>
        </AnimateOnScroll>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ id, skills }) => (
            <div key={id}>
              <h3 data-reveal="" className="mb-3 text-xs text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                {s.groups[id]}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => {
                  const name = label(skill);
                  return (
                    <li key={"nameKey" in skill ? skill.nameKey : name} data-reveal="" className={skill.learning ? CHIP_LEARNING : CHIP_COMFORTABLE}>
                      {name}
                      {skill.months !== undefined && (
                        <span className="text-zinc-600 dark:text-zinc-400">
                          {` · ${formatDuration(skill.months, lang)}`}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <Courses />
      </div>
    </section>
  );
}
