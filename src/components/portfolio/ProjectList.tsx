"use client";

import { useCallback, useRef, useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { projectCatalog, projects, type Project } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import { usePrefetchOnApproach } from "@/hooks/usePrefetchOnApproach";
import { usePreloadPreviews } from "@/hooks/usePreloadPreviews";
import Card from "./Card";
import ExternalLinks from "./ExternalLinks";
import FeaturedBadge from "./FeaturedBadge";
import ProjectModal from "./ProjectModal";
import TagList from "./TagList";
import "./projectArchive.css";
import ArchivePreview, { STACK_SIZE } from "./ArchivePreview";

export default function ProjectList() {
  const { tr } = useLang();
  const p = tr.portfolio;
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const archiveLink = useRef<HTMLAnchorElement>(null);

  usePreloadPreviews();
  usePrefetchOnApproach(archiveLink);

  return (
    <>
      <div className="space-y-6">
        {projects.map((project) => (
          <AnimateOnScroll key={project.id}>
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
              <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-400">
                {p.projects[project.id]}
              </p>
              <TagList tags={project.tags} />
            </Card>
          </AnimateOnScroll>
        ))}
      </div>

      {projectCatalog.length > projects.length && (
        <AnimateOnScroll className="mt-6">
          <a
            id="project-archive-link"
            ref={archiveLink}
            href="/all-projects"
            className="project-archive-cover project-archive-trigger scroll-mt-[52vh] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500"
          >
            <span className="archive-stack" aria-hidden="true">
              {projectCatalog.slice(0, STACK_SIZE).map((project, index) => (
                <ArchivePreview key={project.id} project={project} index={index} />
              ))}
            </span>
            <span className="archive-label">{p.projectArchive.title} ({projectCatalog.length})</span>
            <span aria-hidden="true" className="ml-auto">→</span>
          </a>
        </AnimateOnScroll>
      )}

      {selected && <ProjectModal project={selected} onClose={close} />}
    </>
  );
}
