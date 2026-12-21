import type { SportAchievement, SportAchievementId } from "@/data/sport";

export type SortColumn = "place" | "competition" | "sport" | "year";
export type SortState = { column: SortColumn; descending: boolean };

type Texts = Record<SportAchievementId, { competition: string; sport: string }>;

/** A click on a column: the active one flips, a new one starts with best places, A–Z or the latest year. */
export function nextSort(current: SortState | null, column: SortColumn): SortState {
  if (current?.column === column) return { column, descending: !current.descending };
  return { column, descending: column === "year" };
}

/**
 * Sorted copy of the list. Rows without a place or a year stay last in both
 * directions, and equal rows keep the order they had.
 */
export function sortAchievements(
  achievements: SportAchievement[],
  { column, descending }: SortState,
  texts: Texts,
  lang: string,
): SportAchievement[] {
  const collator = new Intl.Collator(lang, { numeric: true, ignorePunctuation: true });
  const direction = descending ? -1 : 1;

  return [...achievements].sort((a, b) => {
    if (column === "competition" || column === "sport") {
      return direction * collator.compare(texts[a.id][column], texts[b.id][column]);
    }
    const x = a[column];
    const y = b[column];
    if (x === null || y === null) return Number(x === null) - Number(y === null);
    return direction * (x - y);
  });
}
