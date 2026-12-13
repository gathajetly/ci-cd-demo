import { test } from "node:test";
import assert from "node:assert/strict";
import { calculateTip } from "../src/logic.js";

test("calculates tip and total", () => {
  assert.deepEqual(calculateTip(100, 10), { tip: 10, total: 110, perPerson: 110 });
});

test("splits between people", () => {
  assert.equal(calculateTip(100, 20, 4).perPerson, 30);
});

test("rejects negative bill", () => {
  assert.throws(() => calculateTip(-5, 10), /Invalid input/);
});
