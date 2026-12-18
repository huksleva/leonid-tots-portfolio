"use client";

import { useCallback, useState } from "react";
import { projectCatalog, type Project } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import ExternalLinks from "./ExternalLinks";
import ProjectModal from "./ProjectModal";
import "./projectArchive.css";
import ArchivePreview from "./ArchivePreview";

export default function ProjectArchive() {
  const { tr } = useLang();
  const { projectArchive, projects } = tr.portfolio;
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <main id="main-content" className="min-h-dvh px-6 pt-10 pb-16 sm:pt-16">
      <div className="mx-auto max-w-4xl">
        {/* Return the cover to the same place in the project list. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a
          href="/#project-archive-link"
          className="group inline-flex items-center gap-2 rounded-sm font-mono text-xs text-zinc-600 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1">←</span>
          {projectArchive.back}
        </a>
        <h1 className="mt-6 mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          <span className="archive-label">{projectArchive.title} ({projectCatalog.length})</span>
        </h1>

        <ul className="project-archive-list divide-y divide-zinc-200 border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {projectCatalog.map((project, index) => (
            <li
              key={project.id}
              className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 px-2 py-5 transition-colors focus-within:bg-zinc-100/70 hover:bg-zinc-100/70 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-start sm:gap-x-5 sm:px-3 dark:focus-within:bg-zinc-900/70 dark:hover:bg-zinc-900/70"
            >
              {project.media ? (
                <ArchivePreview project={project} index={index} />
              ) : (
                <span aria-hidden="true" className="archive-preview grid place-items-center bg-zinc-100 font-mono text-xs dark:bg-zinc-900">
                  {project.tags[0]}
                </span>
              )}
              <div className="min-w-0">
                <h2 id={`archive-project-${project.id}`} translate="no" className="font-semibold">
                  {project.name}
                  <span aria-hidden="true" className="ml-2 inline-block text-zinc-500 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 dark:text-zinc-400">›</span>
                </h2>
                <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {projects[project.id]}
                </p>
              </div>
              <button
                type="button"
                aria-labelledby={`archive-project-${project.id}`}
                aria-haspopup="dialog"
                onClick={() => setSelected(project)}
                className="absolute inset-0 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-500"
              />
              <ExternalLinks
                links={project.links}
                className="pointer-events-none relative z-10 col-start-2 sm:col-start-3 sm:justify-end [&>a]:pointer-events-auto"
              />
            </li>
          ))}
        </ul>
      </div>

      {selected && <ProjectModal project={selected} onClose={close} />}
    </main>
  );
}
