"use client";

import type { Project } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import ExternalLinks from "./ExternalLinks";
import Modal from "./Modal";
import PlaceBadge from "./PlaceBadge";
import ProjectMedia from "./ProjectMedia";
import TagList from "./TagList";

type Props = {
  project: Project;
  onClose: () => void;
};

export default function ProjectModal({ project, onClose }: Props) {
  const { tr } = useLang();
  const p = tr.portfolio;
  const titleId = `project-modal-${project.id}`;

  return (
    <Modal labelledBy={titleId} onClose={onClose} className="w-full max-w-lg overflow-y-auto">
      {project.media && (
        <div className="relative aspect-video max-h-[35vh] w-full bg-zinc-100 dark:bg-zinc-800">
          <ProjectMedia media={project.media} alt={project.name} />
        </div>
      )}

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2 pr-8">
          <h3 id={titleId} translate="no" className="font-semibold text-zinc-900 dark:text-zinc-100">
            {project.name}
          </h3>
          {project.place && <PlaceBadge place={project.place}>{p.badge}</PlaceBadge>}
        </div>

        <p className="mt-3 mb-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-400">
          {p.projects[project.id]}
        </p>

        <TagList tags={project.tags} className="mb-5" />

        <ExternalLinks
          links={[...project.links].sort((a, b) => Number(b.kind === "github") - Number(a.kind === "github"))}
          size="md"
          className="gap-3"
        />
      </div>
    </Modal>
  );
}
