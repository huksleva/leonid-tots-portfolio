import Image from "next/image";
import type { Project } from "@/data/portfolio";

export const STACK_SIZE = 3;

export default function ArchivePreview({ project, index }: { project: Project; index: number }) {
  const { media } = project;
  if (!media) return null;

  return (
    <Image
      alt=""
      src={media.type === "video" ? media.poster : media.src}
      width={100}
      height={70}
      loading={index < STACK_SIZE ? "eager" : "lazy"}
      className="archive-preview"
      style={{ viewTransitionName: index < STACK_SIZE ? `preview-${project.id}` : undefined }}
    />
  );
}
