import assert from "node:assert/strict";
import { test } from "node:test";
import { sportTeams, type SportTeam } from "../data/sport.ts";
import type { SortState } from "./sportSort.ts";
import { sortTeams, type TeamSortColumn } from "./teamSort.ts";
import { t } from "./translations.ts";

const texts = t.ru.sport.teams.items;
const sort = (state: SortState<TeamSortColumn>, teams: SportTeam[] = sportTeams) => sortTeams(teams, state, texts, "ru");

test("teams and sports go in alphabetical order both ways", () => {
  for (const column of ["name", "sport"] as const) {
    for (const descending of [false, true]) {
      const names = sort({ column, descending }).map(({ id }) => texts[id][column]);
      const compare = new Intl.Collator("ru", { ignorePunctuation: true }).compare;
      assert.deepEqual(names, [...names].sort((a, b) => (descending ? -1 : 1) * compare(a, b)));
    }
  }
});

test("years go by the first one, then by the last one", () => {
  const ids = sort({ column: "year", descending: false }).map(({ id }) => id);
  assert.deepEqual(ids, ["ska", "silverLions", "sbr88", "piter", "pentathlonSchool"]);
  assert.deepEqual(
    sort({ column: "year", descending: true }).map(({ id }) => id),
    ids.reverse(),
  );
});

test("a current team counts as the latest of those that started in the same year", () => {
  const teams: SportTeam[] = [
    { id: "piter", from: 2014, to: null },
    { id: "ska", from: 2014, to: 2016 },
    { id: "sbr88", from: 2014, to: null },
  ];
  const ids = sort({ column: "year", descending: false }, teams).map(({ id }) => id);
  assert.deepEqual(ids, ["ska", "piter", "sbr88"]);
});

test("the source list is not changed and equal rows keep their order", () => {
  const before = [...sportTeams];
  const hockey = sort({ column: "sport", descending: true }).filter(({ id }) => texts[id].sport === "Хоккей");
  assert.deepEqual(hockey, before.filter(({ id }) => texts[id].sport === "Хоккей"));
  assert.deepEqual(sportTeams, before);
});
