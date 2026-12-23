import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { t } from "../lib/translations.ts";
import { allAchievements, sportCups, sportRanks, sportTeams } from "./sport.ts";

test("every achievement with a text is on the board exactly once", () => {
  const ids = allAchievements.map(({ id }) => id).sort();
  assert.deepEqual(ids, Object.keys(t.ru.sport.achievements).sort());
  assert.deepEqual(ids, Object.keys(t.en.sport.achievements).sort());
});

test("every team with a text is on the board exactly once", () => {
  const ids = sportTeams.map(({ id }) => id).sort();
  assert.deepEqual(ids, Object.keys(t.ru.sport.teams.items).sort());
  assert.deepEqual(ids, Object.keys(t.en.sport.teams.items).sort());
});

test("every cup with a text is in the gallery exactly once", () => {
  const ids = sportCups.map(({ id }) => id).sort();
  assert.deepEqual(ids, Object.keys(t.ru.sport.cups.items).sort());
  assert.deepEqual(ids, Object.keys(t.en.sport.cups.items).sort());
});

test("every rank with a text is on the board exactly once", () => {
  const ids = sportRanks.map(({ id }) => id).sort();
  assert.deepEqual(ids, Object.keys(t.ru.sport.ranks.items).sort());
  assert.deepEqual(ids, Object.keys(t.en.sport.ranks.items).sort());
});

test("images on the page and files in public/sport match", () => {
  const images = [
    ...allAchievements.flatMap(({ images }) => images),
    ...sportCups.map(({ image }) => image),
    ...sportRanks.flatMap(({ image }) => image ?? []),
  ];
  for (const image of images) assert.ok(existsSync(`public${image}`), `${image} is missing`);
  assert.deepEqual([...images].sort(), readdirSync("public/sport").map((file) => `/sport/${file}`).sort());
});
