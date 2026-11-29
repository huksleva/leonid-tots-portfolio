"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Project } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import ExternalLinks from "./ExternalLinks";
import FeaturedBadge from "./FeaturedBadge";
import TagList from "./TagList";

type Props = {
  project: Project;
  onClose: () => void;
};

function useBodyScrollLock() {
  useEffect(() => {
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.overflow = "hidden";
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.width = "100%";
    return () => {
      style.overflow = "";
      style.position = "";
      style.top = "";
      style.width = "";
      window.scrollTo(0, scrollY);
    };
  }, []);
}

export default function ProjectModal({ project, onClose }: Props) {
  const { tr } = useLang();
  const p = tr.portfolio;
  const [imgLoaded, setImgLoaded] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = `project-modal-${project.id}`;

  useBodyScrollLock();

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md"
        style={{ animation: "fadeIn 0.2s ease both" }}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-full w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-zinc-900"
        style={{ animation: "fadeUp 0.25s ease both" }}
      >
        <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-800">
          {project.media ? (
            <>
              {!imgLoaded && (
                <div className="absolute inset-0 animate-pulse bg-zinc-200 dark:bg-zinc-700" />
              )}
              <Image
                src={project.media}
                alt={project.name}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                onLoad={() => setImgLoaded(true)}
                style={{ objectPosition: project.imagePosition ?? "center" }}
                className={`object-cover transition-opacity duration-300 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
              />
            </>
          ) : (
            <div className="flex h-full items-center justify-center">
              <p className="font-mono text-xs text-zinc-400">{p.noPreview}</p>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <h3 id={titleId} translate="no" className="font-semibold text-zinc-900 dark:text-zinc-100">
                {project.name}
              </h3>
              {project.featured && <FeaturedBadge>{p.badge}</FeaturedBadge>}
            </div>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label={p.close}
              className="shrink-0 rounded-md p-1 text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <p className="mt-3 mb-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {p.projects[project.id]}
          </p>

          <TagList tags={project.tags} className="mb-5" />

          <ExternalLinks
            links={[...project.links].sort((a, b) => Number(b.kind === "github") - Number(a.kind === "github"))}
            size="md"
            className="gap-3"
          />
        </div>
      </div>
    </div>
  );
}
