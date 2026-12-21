import type { t } from "@/lib/translations";

export type SportAchievementId = keyof (typeof t)["en"]["sport"]["achievements"];

export type SportAchievement = {
  id: SportAchievementId;
  year: number;
  /** Place taken; null for ranks and participation, shown with the result text instead. */
  place: number | null;
  /** Path from public/, e.g. /sport/city-swim-2024.webp or a .pdf. */
  scan: string;
};

// Board order: the most significant result first.
// TODO: заменить реальными данными
export const sportAchievements: SportAchievement[] = [
  { id: "cityChampionship", year: 2024, place: 1, scan: "/sport/city-championship.webp" },
  { id: "regionalCup", year: 2023, place: 1, scan: "/sport/regional-cup.pdf" },
  { id: "springTournament", year: 2022, place: 2, scan: "/sport/spring-tournament.webp" },
];
