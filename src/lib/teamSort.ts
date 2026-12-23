import type { SportTeam, SportTeamId } from "@/data/sport";
import type { SortState } from "@/lib/sportSort";

export type TeamSortColumn = "name" | "sport" | "year";

type Texts = Record<SportTeamId, { name: string; sport: string }>;

/** By the first year, then by the last one; a current team counts as the latest. */
function compareYears(a: SportTeam, b: SportTeam): number {
  if (a.from !== b.from || a.to === b.to) return a.from - b.from;
  return (a.to ?? Infinity) - (b.to ?? Infinity);
}

/** Sorted copy of the list; equal rows keep the order they had. */
export function sortTeams(
  teams: SportTeam[],
  { column, descending }: SortState<TeamSortColumn>,
  texts: Texts,
  lang: string,
): SportTeam[] {
  const collator = new Intl.Collator(lang, { ignorePunctuation: true });
  const direction = descending ? -1 : 1;

  return [...teams].sort((a, b) => {
    if (column === "year") return direction * compareYears(a, b);
    return direction * collator.compare(texts[a.id][column], texts[b.id][column]);
  });
}
