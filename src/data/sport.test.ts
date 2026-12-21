import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { t } from "../lib/translations.ts";
import { mainAchievements, otherAchievements } from "./sport.ts";

const all = [...mainAchievements, ...otherAchievements];

test("every achievement with a text is on exactly one board", () => {
  const ids = all.map(({ id }) => id).sort();
  assert.deepEqual(ids, Object.keys(t.ru.sport.achievements).sort());
  assert.deepEqual(ids, Object.keys(t.en.sport.achievements).sort());
});

test("scans on the page and files in public/sport match", () => {
  const images = all.flatMap(({ images }) => images);
  for (const image of images) assert.ok(existsSync(`public${image}`), `${image} is missing`);
  assert.deepEqual([...images].sort(), readdirSync("public/sport").map((file) => `/sport/${file}`).sort());
});
