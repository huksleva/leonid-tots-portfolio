import assert from "node:assert/strict";
import { test } from "node:test";
import { formatTeamYears } from "./teamYears.ts";

test("a finished membership shows both years", () => {
  assert.equal(formatTeamYears({ from: 2015, to: 2018 }, "present"), "2015–2018");
});

test("a membership within one year shows it once", () => {
  assert.equal(formatTeamYears({ from: 2018, to: 2018 }, "present"), "2018");
});

test("a current membership is open-ended", () => {
  assert.equal(formatTeamYears({ from: 2020, to: null }, "present"), "2020 – present");
});

test("approximate years are marked", () => {
  assert.equal(formatTeamYears({ from: 2016, to: 2019, approximate: true }, "present"), "≈ 2016–2019");
  assert.equal(formatTeamYears({ from: 2018, to: 2018, approximate: true }, "present"), "≈ 2018");
});
