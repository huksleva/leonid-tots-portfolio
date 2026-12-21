/** Characters a split-flap tile cycles through before it stops. */
export const FLAP_CHARS = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export const randomFlapChar = () => FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];

const FLIPS = /[\p{L}\p{N}]/u;

/**
 * One frame of a split-flap board: characters stop left to right as progress
 * goes from 0 to 1; the rest show random characters. Spaces and punctuation
 * never flip.
 */
export function flapFrame(target: string, progress: number, randomChar: () => string): string {
  const p = Math.min(Math.max(progress, 0), 1);
  const chars = Array.from(target);
  return chars
    .map((char, i) => (!FLIPS.test(char) || p >= (i + 1) / chars.length ? char : randomChar()))
    .join("");
}
