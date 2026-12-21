import assert from "node:assert/strict";
import { test } from "node:test";
import { allAchievements } from "../data/sport.ts";
import { nextSort, sortAchievements, type SortState } from "./sportSort.ts";
import { t } from "./translations.ts";

const texts = t.ru.sport.achievements;
const sort = (state: SortState) => sortAchievements(allAchievements, state, texts, "ru");

test("places go from first to last, rows without a place stay at the end", () => {
  const places = sort({ column: "place", descending: false }).map(({ place }) => place);
  const known = places.filter((place) => place !== null);
  assert.deepEqual(known, [...known].sort((a, b) => a - b));
  assert.deepEqual(places.slice(known.length), Array(places.length - known.length).fill(null));
});

test("reversing keeps the empty values at the end", () => {
  const years = sort({ column: "year", descending: true }).map(({ year }) => year);
  assert.equal(years[0], 2022);
  assert.equal(years.at(-1), null);
  assert.equal(sort({ column: "year", descending: false })[0].year, 2009);
  assert.equal(sort({ column: "year", descending: false }).at(-1)?.year, null);
});

test("equal rows keep their order and the source list is not changed", () => {
  const before = [...allAchievements];
  const running = sort({ column: "sport", descending: true }).filter(({ id }) => texts[id].sport === "Бег");
  assert.deepEqual(running, before.filter(({ id }) => texts[id].sport === "Бег"));
  assert.deepEqual(allAchievements, before);
});

test("quotes do not affect the alphabetical order", () => {
  const names = sort({ column: "competition", descending: false }).map(({ id }) => id);
  assert.ok(names.indexOf("family2015") > names.indexOf("karting"));
});

test("a second click on the same column reverses it", () => {
  const first = nextSort(null, "place");
  assert.deepEqual(first, { column: "place", descending: false });
  assert.deepEqual(nextSort(first, "place"), { column: "place", descending: true });
  assert.deepEqual(nextSort(first, "year"), { column: "year", descending: true });
});
