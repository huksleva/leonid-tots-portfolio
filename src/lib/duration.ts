import type { Lang } from "./translations";

const YEAR_WORDS: Record<Lang, Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }> = {
  ru: { one: "год", few: "года", many: "лет", other: "года" },
  en: { one: "yr", other: "yrs" },
};

const MONTH_WORD: Record<Lang, string> = { ru: "мес.", en: "mo" };

/** Formats an experience length: 2 → "2 мес." / "2 mo", 18 → "1,5 года" / "1.5 yrs". */
export function formatDuration(months: number, lang: Lang): string {
  if (months < 12) return `${months} ${MONTH_WORD[lang]}`;

  const years = Math.round((months / 12) * 10) / 10;
  const number = new Intl.NumberFormat(lang).format(years);
  const rule = new Intl.PluralRules(lang).select(years);
  const words = YEAR_WORDS[lang];
  return `${number} ${words[rule] ?? words.other}`;
}
