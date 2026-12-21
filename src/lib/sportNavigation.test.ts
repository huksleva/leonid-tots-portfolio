import { test } from "node:test";
import assert from "node:assert/strict";
import { previousIsHome } from "./sportNavigation.ts";

const origin = "https://leonidtots.dev";

test("previousIsHome is false in a fresh tab with no previous entry", () => {
  assert.equal(previousIsHome(undefined, origin), false);
});

test("previousIsHome is true when the previous entry is the home page", () => {
  assert.equal(previousIsHome("https://leonidtots.dev/", origin), true);
  assert.equal(previousIsHome("https://leonidtots.dev/#portfolio", origin), true);
});

test("previousIsHome is false for another page or another site", () => {
  assert.equal(previousIsHome("https://leonidtots.dev/all-projects", origin), false);
  assert.equal(previousIsHome("https://example.com/", origin), false);
});
