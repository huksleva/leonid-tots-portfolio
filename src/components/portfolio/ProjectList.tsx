"use client";

import { useCallback, useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { projects, type Project } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import { usePreloadPreviews } from "@/hooks/usePreloadPreviews";
import Card from "./Card";
import ExternalLinks from "./ExternalLinks";
import FeaturedBadge from "./FeaturedBadge";
import ProjectModal from "./ProjectModal";
import TagList from "./TagList";

export default function ProjectList() {
  const { tr } = useLang();
  const p = tr.portfolio;
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  usePreloadPreviews();

  return (
    <>
      <div className="space-y-6">
        {projects.map((project, i) => (
          <AnimateOnScroll key={project.id} delay={i * 120}>
            <Card onSelect={() => setSelected(project)}>
              <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 translate="no" className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {project.name}
                  </h3>
                  {project.featured && <FeaturedBadge>{p.badge}</FeaturedBadge>}
                </div>
                <ExternalLinks links={project.links} className="relative z-10 shrink-0" />
              </div>
              <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {p.projects[project.id]}
              </p>
              <TagList tags={project.tags} />
            </Card>
          </AnimateOnScroll>
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </>
  );
}
