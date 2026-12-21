"use client";

import type { SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import FlapText from "./FlapText";

type Props = {
  achievements: SportAchievement[];
  caption: string;
  /** Milliseconds before the first row starts to flip. */
  startDelay?: number;
  onSelect: (achievement: SportAchievement) => void;
};

const ROW_STAGGER = 120;
// Rows past this one flip together with it: a long board should not take seconds to settle.
const LAST_STAGGERED_ROW = 10;
// Shown where the certificate has no place or no year.
const EMPTY = "—";

export default function SportBoard({ achievements, caption, startDelay = 0, onSelect }: Props) {
  const { tr } = useLang();
  const { columns, achievements: texts, openScan } = tr.sport;

  return (
    <table className="sport-board">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{columns.place}</th>
          <th scope="col">{columns.competition}</th>
          <th scope="col" className="sport-wide">
            {columns.sport}
          </th>
          <th scope="col" className="sport-wide">
            {columns.year}
          </th>
        </tr>
      </thead>
      <tbody>
        {achievements.map((achievement, index) => {
          const text = texts[achievement.id];
          const delay = startDelay + Math.min(index, LAST_STAGGERED_ROW) * ROW_STAGGER;
          const place = String(achievement.place ?? EMPTY);
          const year = String(achievement.year ?? EMPTY);
          return (
            <tr key={achievement.id} className="sport-row">
              <td className={achievement.place === 1 ? "sport-tile sport-gold" : "sport-tile"}>
                {/* Stretched over the whole row, so the row opens the certificate. */}
                <button
                  type="button"
                  className="sport-row-button"
                  aria-label={`${openScan}: ${text.competition}, ${text.detail}`}
                  onClick={() => onSelect(achievement)}
                />
                <FlapText text={place} delay={delay} />
              </td>
              <td className="sport-tile sport-name">
                <FlapText text={text.competition.toUpperCase()} delay={delay} />
                <span className="sport-narrow">
                  <FlapText text={(achievement.year === null ? text.sport : `${text.sport} · ${year}`).toUpperCase()} delay={delay} />
                </span>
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
