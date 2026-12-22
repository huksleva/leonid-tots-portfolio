import type { SportTeam } from "@/data/sport";

type Years = Pick<SportTeam, "from" | "to" | "approximate">;

/** "2015–2018", "2018" for a single year, "2020 – present" for a current team; "≈" marks approximate years. */
export function formatTeamYears({ from, to, approximate }: Years, present: string): string {
  const prefix = approximate ? "≈ " : "";
  if (to === null) return `${prefix}${from} – ${present}`;
  return prefix + (from === to ? String(from) : `${from}–${to}`);
}
