import { test } from "node:test";
import assert from "node:assert/strict";
import { circleRadius, pickTransition, type SportTransitionRecord } from "./sportTransition.ts";

const enter: SportTransitionRecord = { direction: "enter", x: 10, y: 20, at: 1000 };
const leave: SportTransitionRecord = { direction: "leave", x: 10, y: 20, at: 1000 };

test("circleRadius reaches the farthest corner", () => {
  assert.equal(circleRadius(0, 0, 300, 400), 500);
  assert.equal(circleRadius(150, 200, 300, 400), 250);
});

test("pickTransition ignores a missing or broken record", () => {
  assert.equal(pickTransition(null, 0, "/sport"), null);
  assert.equal(pickTransition("{bad", 0, "/sport"), null);
});

test("pickTransition plays enter only on the sport page", () => {
  const raw = JSON.stringify(enter);
  assert.deepEqual(pickTransition(raw, 2000, "/sport"), enter);
  assert.deepEqual(pickTransition(raw, 2000, "/sport/"), enter);
  assert.equal(pickTransition(raw, 2000, "/"), null);
  assert.equal(pickTransition(raw, 2000, "/all-projects"), null);
});

test("pickTransition drops a record older than five seconds", () => {
  assert.equal(pickTransition(JSON.stringify(enter), 7001, "/sport"), null);
});

test("pickTransition plays leave only on the home page", () => {
  const raw = JSON.stringify(leave);
  assert.deepEqual(pickTransition(raw, 2000, "/"), leave);
  assert.equal(pickTransition(raw, 2000, "/sport"), null);
});
