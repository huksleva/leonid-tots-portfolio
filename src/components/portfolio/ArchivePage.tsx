"use client";

import type { ReactNode } from "react";
import { useLang } from "@/contexts/LanguageContext";
import type { ExternalLink, PortfolioTab } from "@/data/portfolio";
import { archiveLinkId, type Preview } from "@/lib/archive";
import ArchivePreview from "./ArchivePreview";
import ExternalLinks from "./ExternalLinks";
import "./archive.css";

export type ArchiveItem = {
  id: string;
  name: string;
  meta?: string;
  desc: string;
  preview: Preview;
  links: ExternalLink[];
  /** Opens the details; without it the row is plain text. */
  onSelect?: () => void;
};

type Props = {
  tab: PortfolioTab;
  items: ArchiveItem[];
  /** The dialog with details, when one is open. */
  children?: ReactNode;
};

/** Full list of a portfolio tab. */
export default function ArchivePage({ tab, items, children }: Props) {
  const { tr } = useLang();
  const { titles, back } = tr.portfolio.archive;

  return (
    <main id="main-content" className="min-h-dvh px-6 pt-10 pb-16 sm:pt-16">
      <div className="mx-auto max-w-4xl">
        {/* A plain <a>: the transition needs a cross-document navigation back to the link that led here. */}
        <a
          href={`/#${archiveLinkId(tab)}`}
          className="group inline-flex items-center gap-2 rounded-sm font-mono text-xs text-zinc-700 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 dark:text-zinc-400"
        >
          <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-1">←</span>
          {back}
        </a>
        <h1 className="mt-6 mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          <span className="archive-label">{titles[tab]} ({items.length})</span>
        </h1>

        <ul className="divide-y divide-zinc-200 border-b border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {items.map(({ id, name, meta, desc, preview, links, onSelect }, index) => (
            <li
              key={id}
              className="group relative grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-3 px-2 py-5 transition-colors focus-within:bg-white hover:bg-white sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-start sm:gap-x-5 sm:px-3 dark:focus-within:bg-zinc-900/70 dark:hover:bg-zinc-900/70"
            >
              <ArchivePreview preview={preview} index={index} />
              <div className="min-w-0">
                <h2 id={`archive-${id}`} translate={tab === "projects" ? "no" : undefined} className="font-semibold">
                  {name}
                  {onSelect && (
                    <span aria-hidden="true" className="ml-2 inline-block text-zinc-600 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 dark:text-zinc-400">›</span>
                  )}
                </h2>
                {meta && <p className="mt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">{meta}</p>}
                <p className="mt-1.5 line-clamp-2 max-w-2xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-400">
                  {desc}
                </p>
              </div>
              {onSelect && (
                <button
                  type="button"
                  aria-labelledby={`archive-${id}`}
                  aria-haspopup="dialog"
                  onClick={onSelect}
                  className="absolute inset-0 cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-500"
                />
              )}
              {links.length > 0 && (
                <ExternalLinks
                  links={links}
                  className="pointer-events-none relative z-10 col-start-2 sm:col-start-3 sm:justify-end [&>a]:pointer-events-auto"
                />
              )}
            </li>
          ))}
        </ul>
      </div>
      {children}
    </main>
  );
}
