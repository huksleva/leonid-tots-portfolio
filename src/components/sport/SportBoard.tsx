"use client";

import { sportAchievements, type SportAchievement } from "@/data/sport";
import { useLang } from "@/contexts/LanguageContext";
import FlapText from "./FlapText";

type Props = {
  onSelect: (achievement: SportAchievement) => void;
};

// The board starts flipping once the circle has covered the screen.
const FIRST_ROW_DELAY = 400;
const ROW_STAGGER = 120;

export default function SportBoard({ onSelect }: Props) {
  const { tr } = useLang();
  const { columns, achievements, caption, openScan } = tr.sport;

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
        {sportAchievements.map((achievement, index) => {
          const text = achievements[achievement.id];
          const delay = FIRST_ROW_DELAY + index * ROW_STAGGER;
          const place = achievement.place === null ? text.result : String(achievement.place);
          return (
            <tr key={achievement.id} className="sport-row">
              <td className={achievement.place === 1 ? "sport-tile sport-gold" : "sport-tile"}>
                {/* Stretched over the whole row, so the row opens the certificate. */}
                <button
                  type="button"
                  className="sport-row-button"
                  aria-label={`${openScan}: ${text.competition}, ${achievement.year}`}
                  onClick={() => onSelect(achievement)}
                />
                <FlapText text={place} delay={delay} />
              </td>
              <td className="sport-tile sport-name">
                <FlapText text={text.competition.toUpperCase()} delay={delay} />
                <span className="sport-narrow">
                  <FlapText text={`${text.sport} · ${achievement.year}`.toUpperCase()} delay={delay} />
                </span>
              </td>
              <td className="sport-tile sport-wide">
                <FlapText text={text.sport.toUpperCase()} delay={delay} />
              </td>
              <td className="sport-tile sport-wide">
                <FlapText text={String(achievement.year)} delay={delay} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
