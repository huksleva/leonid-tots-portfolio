"use client";

import { useState } from "react";
import type { SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import { formatLocation, nextSort, sortAchievements, type SortColumn, type SortState } from "@/lib/sportSort";
import FlapText from "./FlapText";

type Props = {
  achievements: SportAchievement[];
  caption: string;
  /** Milliseconds before the first row starts to flip when the page opens. */
  startDelay: number;
  /** The visitor has already changed the board: rows flip at once and faster. */
  changed: boolean;
  onSelect: (achievement: SportAchievement) => void;
};

const ROW_STAGGER = 120;
const CHANGED_ROW_STAGGER = 25;
// Rows past this one flip together with it: a long board should not take seconds to settle.
const LAST_STAGGERED_ROW = 10;
// Shown where there is no place to name or the location or year is unknown.
const EMPTY = "—";

const MEDALS = new Map([
  [1, "gold"],
  [2, "silver"],
  [3, "bronze"],
]);

export default function SportBoard({ achievements, caption, startDelay, changed, onSelect }: Props) {
  const { tr, lang } = useLang();
  const { columns, achievements: texts, cities, participation, openScan } = tr.sport;
  const [sort, setSort] = useState<SortState | null>(null);
  const rows = sort ? sortAchievements(achievements, sort, tr.sport, lang) : achievements;
  const quick = changed || sort !== null;

  const ariaSort = (column: SortColumn) => {
    if (sort?.column !== column) return undefined;
    return sort.descending ? "descending" : "ascending";
  };

  const sortButton = (column: SortColumn) => {
    const active = sort?.column === column;
    return (
      <button type="button" className="sport-sort" data-active={active} onClick={() => setSort(nextSort(sort, column))}>
        {columns[column]}
        <span aria-hidden="true">{active ? (sort.descending ? "↓" : "↑") : "↕"}</span>
      </button>
    );
  };

  return (
    <table className="sport-board">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col" aria-sort={ariaSort("place")}>
            {sortButton("place")}
          </th>
          <th scope="col" aria-sort={ariaSort("competition")}>
            {sortButton("competition")}
            {/* On a narrow screen these columns are folded into this one. */}
            <span className="sport-narrow-sort">
              {sortButton("location")}
              {sortButton("sport")}
              {sortButton("year")}
            </span>
          </th>
          <th scope="col" className="sport-wide" aria-sort={ariaSort("location")}>
            {sortButton("location")}
          </th>
          <th scope="col" className="sport-wide" aria-sort={ariaSort("sport")}>
            {sortButton("sport")}
          </th>
          <th scope="col" className="sport-wide" aria-sort={ariaSort("year")}>
            {sortButton("year")}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((achievement, index) => {
          const text = texts[achievement.id];
          const step = Math.min(index, LAST_STAGGERED_ROW);
          const delay = quick ? step * CHANGED_ROW_STAGGER : startDelay + step * ROW_STAGGER;
          const medal = achievement.place === null ? undefined : MEDALS.get(achievement.place);
          const place = String(achievement.place ?? (achievement.unranked ? participation.short : EMPTY));
          const year = String(achievement.year ?? EMPTY);
          const location = formatLocation(achievement, cities);
          const summary = [location, text.sport, achievement.year].filter((part) => part !== null).join(" · ");
          return (
            // Keyed by position: on sorting the rows stay and flip to new text, like a departure board.
            <tr key={index} className="sport-row">
              <td className={`sport-tile sport-place${medal ? " sport-medal" : ""}`} data-medal={medal}>
                {/* Stretched over the whole row, so the row opens the certificate. */}
                <button
                  type="button"
                  className="sport-row-button"
                  aria-label={`${openScan}: ${text.competition}, ${text.detail}`}
                  onClick={() => onSelect(achievement)}
                />
                <FlapText text={place} label={achievement.unranked ? participation.full : undefined} delay={delay} />
              </td>
              <td className="sport-tile sport-name">
                <FlapText text={text.competition.toUpperCase()} delay={delay} />
                <span className="sport-narrow">
                  <FlapText text={summary.toUpperCase()} delay={delay} />
                </span>
              </td>
              <td className="sport-tile sport-wide">
                <FlapText text={(location ?? EMPTY).toUpperCase()} delay={delay} />
              </td>
              <td className="sport-tile sport-wide">
                <FlapText text={text.sport.toUpperCase()} delay={delay} />
              </td>
              <td className="sport-tile sport-wide">
                <FlapText text={year} delay={delay} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
