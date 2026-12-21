import assert from "node:assert/strict";
import { test } from "node:test";
import { compositedViewTransitionsScript } from "./compositedViewTransitions.ts";

test("a transition skipped by the browser leaves no unhandled rejection", async () => {
  const listeners: ((event: unknown) => void)[] = [];
  const addEventListener = (_type: string, listener: (event: unknown) => void) => listeners.push(listener);
  new Function("addEventListener", compositedViewTransitionsScript)(addEventListener);
  assert.equal(listeners.length, 1);

  const unhandled: unknown[] = [];
  const onUnhandled = (reason: unknown) => unhandled.push(reason);
  process.on("unhandledRejection", onUnhandled);
  listeners[0]({ viewTransition: { ready: Promise.reject(new Error("Transition was aborted")) } });
  await new Promise((resolve) => setTimeout(resolve, 10));
  process.off("unhandledRejection", onUnhandled);

  assert.deepEqual(unhandled, []);
});
