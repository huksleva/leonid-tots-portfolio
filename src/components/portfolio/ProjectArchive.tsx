"use client";

import { useCallback, useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { projectCatalog, type Project } from "@/data/portfolio";
import { projectPreview } from "@/lib/archive";
import ArchivePage from "./ArchivePage";
import ProjectModal from "./ProjectModal";

export default function ProjectArchive() {
  const { tr } = useLang();
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const items = projectCatalog.map((project) => ({
    id: project.id,
    name: project.name,
    desc: tr.portfolio.projects[project.id],
    preview: projectPreview(project),
    links: project.links,
    onSelect: () => setSelected(project),
  }));

  return (
    <ArchivePage tab="projects" items={items}>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </ArchivePage>
  );
}
