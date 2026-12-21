"use client";

import { useRef } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLang } from "@/contexts/LanguageContext";
import { catalogs, hasArchive, type PortfolioTab } from "@/data/portfolio";
import { usePrefetchOnApproach } from "@/hooks/usePrefetchOnApproach";
import { archiveLinkId, archiveSlug, type Preview } from "@/lib/archive";
import ArchivePreview, { STACK_SIZE } from "./ArchivePreview";
import "./archive.css";

type Props = {
  tab: PortfolioTab;
  /** Previews of the whole catalog, in its order. */
  previews: Preview[];
};

/** Link to the full list of a tab. Shows up by itself once the tab has more entries than it displays. */
export default function ArchiveLink({ tab, previews }: Props) {
  const { tr } = useLang();
  const link = useRef<HTMLAnchorElement>(null);
  usePrefetchOnApproach(link);

  if (!hasArchive(tab)) return null;

  return (
    <AnimateOnScroll className="mt-6">
      {/* The anchor is not on the link itself: the browser would focus it on the way back and outline it. */}
      <div id={archiveLinkId(tab)} className="scroll-mt-[52vh]">
        <a
          ref={link}
          href={`/${archiveSlug(tab)}`}
          className="archive-trigger focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500"
        >
          <span className="archive-stack" aria-hidden="true">
            {previews.slice(0, STACK_SIZE).map((preview, index) => (
              <ArchivePreview key={index} preview={preview} index={index} />
            ))}
          </span>
          <span className="archive-label">
            {tr.portfolio.archive.titles[tab]} ({catalogs[tab].length})
          </span>
          <span aria-hidden="true" className="ml-auto">→</span>
        </a>
      </div>
    </AnimateOnScroll>
  );
}
