import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { t } from "../lib/translations.ts";
import { allAchievements } from "./sport.ts";

test("every achievement with a text is on the board exactly once", () => {
  const ids = allAchievements.map(({ id }) => id).sort();
  assert.deepEqual(ids, Object.keys(t.ru.sport.achievements).sort());
  assert.deepEqual(ids, Object.keys(t.en.sport.achievements).sort());
});

test("scans on the page and files in public/sport match", () => {
  const images = allAchievements.flatMap(({ images }) => images);
  for (const image of images) assert.ok(existsSync(`public${image}`), `${image} is missing`);
  assert.deepEqual([...images].sort(), readdirSync("public/sport").map((file) => `/sport/${file}`).sort());
});
