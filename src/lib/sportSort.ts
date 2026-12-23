import type { SportAchievement, SportAchievementId, SportCityId } from "@/data/sport";

export type SortColumn = "place" | "competition" | "location" | "sport" | "year";
export type SortState<Column extends string = SortColumn> = { column: Column; descending: boolean };

type Cities = Record<SportCityId, string>;
type Texts = {
  achievements: Record<SportAchievementId, { competition: string; sport: string }>;
  cities: Cities;
};

/** "EST Tartu", the country alone when the city is unknown, or null when both are. */
export function formatLocation({ country, city }: Pick<SportAchievement, "country" | "city">, cities: Cities): string | null {
  return city === null ? country : `${country} ${cities[city]}`;
}

/** Direction of a column for its header, undefined when the board is not sorted by it. */
export function sortDirection<Column extends string>(sort: SortState<Column> | null, column: Column) {
  if (sort?.column !== column) return undefined;
  return sort.descending ? "descending" : "ascending";
}

/** A click on a column: the active one flips, a new one starts with best places, A–Z or the latest year. */
export function nextSort<Column extends string>(current: SortState<Column> | null, column: Column): SortState<Column> {
  if (current?.column === column) return { column, descending: !current.descending };
  return { column, descending: column === "year" };
}

/**
 * Sorted copy of the list. Rows without a place, a country or a year stay last
 * in both directions, rows without a city are last in their country, and equal
 * rows keep the order they had.
 */
export function sortAchievements(
  achievements: SportAchievement[],
  { column, descending }: SortState,
  { achievements: texts, cities }: Texts,
  lang: string,
): SportAchievement[] {
  const collator = new Intl.Collator(lang, { numeric: true, ignorePunctuation: true });
  const direction = descending ? -1 : 1;

  return [...achievements].sort((a, b) => {
    if (column === "competition" || column === "sport") {
      return direction * collator.compare(texts[a.id][column], texts[b.id][column]);
    }
    if (column === "location") {
      if (a.country === null || b.country === null) return Number(a.country === null) - Number(b.country === null);
      if (a.country !== b.country) return direction * collator.compare(a.country, b.country);
      if (a.city === null || b.city === null) return Number(a.city === null) - Number(b.city === null);
      return direction * collator.compare(cities[a.city], cities[b.city]);
    }
    const x = a[column];
    const y = b[column];
    if (x === null || y === null) return Number(x === null) - Number(y === null);
    return direction * (x - y);
  });
}
