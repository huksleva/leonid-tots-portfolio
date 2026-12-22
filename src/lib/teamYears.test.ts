import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTeamYears } from "./teamYears.ts";

test("a finished membership shows both years", () => {
  assert.equal(formatTeamYears(2015, 2018, "present"), "2015–2018");
});

test("a membership within one year shows it once", () => {
  assert.equal(formatTeamYears(2018, 2018, "present"), "2018");
});

test("a current membership is open-ended", () => {
  assert.equal(formatTeamYears(2020, null, "present"), "2020 – present");
});
