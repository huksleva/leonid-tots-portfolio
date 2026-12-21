"use client";

import { useEffect } from "react";
import { useLang } from "@/contexts/LanguageContext";
import useSectionReveal from "./useSectionReveal";

export default function About() {
  const { tr } = useLang();
  const a = tr.about;
  const section = useSectionReveal();

  useEffect(() => {
    const text = section.current?.querySelector(".about-copy");
    if (!text || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const paragraphs = Array.from(text.querySelectorAll("p"));
    let current = 0;
    let furthest = 0;

    function update() {
      // Measure the stationary paragraph, not the moving text inside it.
      const edge = window.innerHeight - Math.min(64, window.innerHeight * .08);
      while (current < paragraphs.length) {
        const paragraph = paragraphs[current];
        const { top, height } = paragraph.getBoundingClientRect();
        if (!height) return;
        // Give the final one-line paragraph enough scroll distance to fade in.
        const distance = current === paragraphs.length - 1 ? Math.max(height, 96) : height;
        const progress = Math.min(1, (edge - top) / distance);
        if (progress <= furthest) return;
        if (progress < 1) {
          furthest = progress;
          paragraph.style.setProperty("--read", String(progress));
          return;
        }
        paragraph.style.removeProperty("--read");
        current++;
        furthest = 0;
      }
      stop();
    }

    function stop() {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    }

    paragraphs.forEach(p => p.style.setProperty("--read", "0"));
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return stop;
  }, [section]);

  const facts = [
    { label: a.labelLocation, value: a.valueLocation },
    { label: a.labelSpecialty, value: a.valueSpecialty },
    { label: a.labelFocus, value: a.valueFocus },
    { label: a.labelStatus, value: a.valueStatus },
    { label: a.labelLanguages, value: a.valueLanguages },
  ];

  return (
    <section ref={section} id="about" className="px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 data-reveal="" className="mb-12 text-sm font-mono tracking-widest text-zinc-600 dark:text-zinc-400 uppercase">
          {a.title}
        </h2>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="about-copy space-y-4 leading-relaxed text-zinc-700 dark:text-zinc-400">
            <p><span>{a.p1}</span></p>
            <p><span>{a.p2}</span></p>
            <p><span>{a.p3}</span></p>
          </div>
          <div className="space-y-3">
            {facts.map(({ label, value }, i) => (
              <div key={i} data-reveal="" className="about-fact relative flex items-baseline justify-between gap-3 pb-3 motion-reduce:border-b">
                <span className="text-sm text-zinc-600 dark:text-zinc-400">{label}</span>
                <span className="text-right text-sm text-zinc-800 dark:text-zinc-200">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
