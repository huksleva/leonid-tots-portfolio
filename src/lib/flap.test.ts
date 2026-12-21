import { test } from "node:test";
import assert from "node:assert/strict";
import { flapFrame } from "./flap.ts";

const x = () => "X";

test("flapFrame shows the target when the flip is over", () => {
  assert.equal(flapFrame("ABC", 1, x), "ABC");
});

test("flapFrame shows random characters before the flip starts", () => {
  assert.equal(flapFrame("ABC", 0, x), "XXX");
});

test("flapFrame settles characters left to right", () => {
  assert.equal(flapFrame("ABC", 0.34, x), "AXX");
});

test("flapFrame never flips spaces", () => {
  assert.equal(flapFrame("A B", 0, x), "X X");
});

test("flapFrame clamps progress to 0..1", () => {
  assert.equal(flapFrame("AB", 5, x), "AB");
  assert.equal(flapFrame("AB", -1, x), "XX");
});
