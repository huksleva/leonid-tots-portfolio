/** "2015–2018", "2018" for a single year, or "2020 – present" while still in the team. */
export function formatTeamYears(from: number, to: number | null, present: string): string {
  if (to === null) return `${from} – ${present}`;
  return from === to ? String(from) : `${from}–${to}`;
}
