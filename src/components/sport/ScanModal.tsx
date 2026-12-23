"use client";

import { useState } from "react";
import Modal from "@/components/portfolio/Modal";
import type { SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { formatLocation } from "@/lib/sportSort";

type Props = {
  achievement: SportAchievement;
  onClose: () => void;
};

/** Scans of one achievement: the certificate and, when there is one, the bib. */
export default function ScanModal({ achievement, onClose }: Props) {
  const { tr } = useLang();
  const [current, setCurrent] = useState(0);
  const { id, year, images } = achievement;
  const text = tr.sport.achievements[id];
  const title = year === null ? text.competition : `${text.competition} · ${year}`;
  const subtitle = [formatLocation(achievement, tr.sport.cities), text.detail].filter((part) => part !== null).join(" · ");
  const titleId = `scan-modal-${id}`;
  const imageLabel = (index: number) => `${tr.sport.image} ${index + 1} / ${images.length}`;

  return (
    <Modal labelledBy={titleId} onClose={onClose} className="flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden">
      <div className="shrink-0 px-6 pt-5 pr-12 pb-3 font-mono text-sm">
        <h2 id={titleId} className="text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        <p className="mt-1 text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      </div>
      <div className="min-h-0 flex-1 bg-zinc-100 p-3 dark:bg-zinc-950">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export serves scans as they are. */}
        <img
          src={images[current]}
          alt={`${title}. ${imageLabel(current)}`}
          className="h-full w-full object-contain"
        />
      </div>
      {images.length > 1 && (
        <div className="flex shrink-0 justify-center gap-3 p-3">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={imageLabel(index)}
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
              className="h-14 w-14 overflow-hidden rounded border-2 border-transparent opacity-60 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-zinc-500 aria-pressed:border-zinc-900 aria-pressed:opacity-100 dark:aria-pressed:border-zinc-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static export serves scans as they are. */}
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}
