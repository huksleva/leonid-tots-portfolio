"use client";

import { useMemo } from "react";
import type { Olympiad } from "@/data/portfolio";
import { useLang } from "@/contexts/LanguageContext";
import { buildPortfolioGraph, olympiadNodeId } from "@/lib/graph";
import ExternalLinks from "./ExternalLinks";
import ForceGraph from "./ForceGraph";
import Modal from "./Modal";
import PlaceBadge from "./PlaceBadge";
import TagList from "./TagList";

type Props = {
  olympiad: Olympiad;
  onClose: () => void;
};

const LEGEND_DOT = {
  olympiad: "bg-zinc-900 dark:bg-zinc-100",
  project: "bg-zinc-500 dark:bg-zinc-400",
  tech: "border border-zinc-500",
} as const;

export default function OlympiadModal({ olympiad, onClose }: Props) {
  const { tr } = useLang();
  const p = tr.portfolio;
  const text = p.olympiads[olympiad.id];
  const titleId = `olympiad-modal-${olympiad.id}`;

  const olympiadTexts = p.olympiads;
  const graph = useMemo(() => buildPortfolioGraph((id) => olympiadTexts[id].name), [olympiadTexts]);

  return (
    <Modal
      labelledBy={titleId}
      onClose={onClose}
      className="flex h-[85vh] w-full flex-col overflow-hidden md:h-[max(70vh,30rem)] md:w-[70vw] md:flex-row"
    >
      <div className="max-h-[60%] shrink-0 overflow-y-auto border-b border-zinc-200 p-6 md:max-h-none md:w-80 md:border-r md:border-b-0 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pr-8 md:pr-0">
          <h3 id={titleId} className="font-semibold text-zinc-900 dark:text-zinc-100">
            {text.name}
          </h3>
          {olympiad.place ? (
            <PlaceBadge place={olympiad.place}>{text.result}</PlaceBadge>
          ) : (
            <span className="text-xs text-zinc-600 dark:text-zinc-400">{text.result}</span>
          )}
        </div>
        <p className="mt-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">{text.meta}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-400">{text.desc}</p>
        {olympiad.tags.length > 0 && <TagList tags={olympiad.tags} className="mt-4" />}
        {olympiad.links.length > 0 && <ExternalLinks links={olympiad.links} className="mt-4" />}
      </div>

      <div className="relative min-h-0 flex-1 bg-zinc-50 dark:bg-zinc-950/40">
        {/* Strips above and below are reserved for the hint and the legend. */}
        <div className="absolute inset-x-0 top-8 bottom-9">
          <ForceGraph data={graph} focusId={olympiadNodeId(olympiad.id)} label={p.graph.label} />
        </div>
        <ul className="pointer-events-none absolute bottom-3 left-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          {(Object.keys(LEGEND_DOT) as (keyof typeof LEGEND_DOT)[]).map((kind) => (
            <li key={kind} className="flex items-center gap-1.5">
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${LEGEND_DOT[kind]}`} />
              {p.graph.legend[kind]}
            </li>
          ))}
        </ul>
        <p className="pointer-events-none absolute top-3 left-4 text-xs text-zinc-600 dark:text-zinc-400">
          {p.graph.hint}
        </p>
      </div>
    </Modal>
  );
}
