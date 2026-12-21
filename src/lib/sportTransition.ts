/**
 * Logic of the circle transition between the home page and /sport.
 * The functions reference nothing outside their own bodies: the inline
 * <head> script embeds them through toString().
 */

export const SPORT_TRANSITION_KEY = "sport-transition";
/** Centre of the "Sport" button, kept so the circle can collapse back into it. */
export const SPORT_ORIGIN_KEY = "sport-origin";

export type SportTransitionRecord = {
  direction: "enter" | "leave";
  /** Circle centre in viewport pixels. */
  x: number;
  y: number;
  /** Date.now() when the navigation started. */
  at: number;
};

/** Distance from (x, y) to the farthest corner of the viewport. */
export function circleRadius(x: number, y: number, width: number, height: number): number {
  return Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
}

/** The transition to play on this page, or null when the record is absent, stale or meant for another page. */
export function pickTransition(raw: string | null, now: number, pathname: string): SportTransitionRecord | null {
  if (raw === null) return null;
  let record: SportTransitionRecord;
  try {
    record = JSON.parse(raw);
  } catch {
    return null;
  }
  // A navigation that started more than 5 s ago was cancelled or is unrelated.
  if (now - record.at > 5000) return null;
  const onSport = pathname === "/sport" || pathname === "/sport/";
  const expected = onSport ? "enter" : pathname === "/" ? "leave" : null;
  return record.direction === expected ? record : null;
}
