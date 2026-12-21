"use client";

import Modal from "@/components/portfolio/Modal";
import type { SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";

type Props = {
  achievement: SportAchievement;
  onClose: () => void;
};

/** The scan of a certificate: an image, or a PDF with a link to open it in full. */
export default function ScanModal({ achievement, onClose }: Props) {
  const { tr } = useLang();
  const text = tr.sport.achievements[achievement.id];
  const title = `${text.competition} · ${achievement.year}`;
  const titleId = `scan-modal-${achievement.id}`;
  const isPdf = achievement.scan.toLowerCase().endsWith(".pdf");

  return (
    <Modal labelledBy={titleId} onClose={onClose} className="flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden">
      <h2 id={titleId} className="shrink-0 px-6 pt-5 pb-3 pr-12 font-mono text-sm text-zinc-900 dark:text-zinc-100">
        {title}
      </h2>
      <div className="min-h-0 flex-1 bg-zinc-100 dark:bg-zinc-950">
        {isPdf ? (
          <iframe title={title} src={achievement.scan} className="h-full w-full" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- static export serves scans as they are.
          <img src={achievement.scan} alt={`${tr.sport.openScan}: ${title}`} className="h-full w-full object-contain" />
        )}
      </div>
      {isPdf && (
        <a
          href={achievement.scan}
          target="_blank"
          rel="noopener"
          className="shrink-0 px-6 py-3 font-mono text-sm text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
        >
          {tr.sport.pdfFallback} ↗
        </a>
      )}
    </Modal>
  );
}
