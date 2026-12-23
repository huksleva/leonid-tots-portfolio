import assert from "node:assert/strict";
import { test } from "node:test";
import { allAchievements } from "../data/sport.ts";
import { formatLocation, nextSort, sortAchievements, type SortState } from "./sportSort.ts";
import { t } from "./translations.ts";

const texts = t.ru.sport.achievements;
const sort = (state: SortState) => sortAchievements(allAchievements, state, t.ru.sport, "ru");

test("places go from first to last, rows without a place stay at the end", () => {
  const places = sort({ column: "place", descending: false }).map(({ place }) => place);
  const known = places.filter((place) => place !== null);
  assert.deepEqual(known, [...known].sort((a, b) => a - b));
  assert.deepEqual(places.slice(known.length), Array(places.length - known.length).fill(null));
});

test("reversing keeps the empty values at the end", () => {
  const years = sort({ column: "year", descending: true }).map(({ year }) => year);
  assert.equal(years[0], 2023);
  assert.equal(years.at(-1), null);
  assert.equal(sort({ column: "year", descending: false })[0].year, 2009);
  assert.equal(sort({ column: "year", descending: false }).at(-1)?.year, null);
});

test("each country is one group in alphabetical order, rows without a country stay at the end", () => {
  for (const descending of [false, true]) {
    const countries = sort({ column: "location", descending }).map(({ country }) => country);
    const groups = countries.filter((country, index) => country !== countries[index - 1]);
    const known = ["BLR", "ESP", "EST", "GRE", "RUS"];
    assert.deepEqual(groups, [...(descending ? known.reverse() : known), null]);
  }
});

test("cities are in alphabetical order within a country, rows without a city are last in it", () => {
  for (const descending of [false, true]) {
    const russian = sort({ column: "location", descending }).filter(({ country }) => country === "RUS");
    const names = russian.flatMap(({ city }) => (city ? t.ru.sport.cities[city] : []));
    const expected = [...names].sort((a, b) => (descending ? -1 : 1) * a.localeCompare(b, "ru"));
    assert.deepEqual(names, expected);
    assert.ok(russian.slice(names.length).every(({ city }) => city === null));
  }
});

test("a location without a city is the country code alone, without a country it is empty", () => {
  const location = (id: string) => {
    const row = allAchievements.find((achievement) => achievement.id === id);
    assert.ok(row);
    return formatLocation(row, t.ru.sport.cities);
  };
  assert.equal(location("tartuMill2017"), "EST Тарту");
  assert.equal(location("hockey2012"), "RUS");
  assert.equal(location("unnamedGoldPlain"), null);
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
