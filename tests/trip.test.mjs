// Checks the S2-DEMO trip against the chart contract in the redesign guide.
// Run with `npm test` (Node 24 reads the TypeScript file directly).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BASELINE,
  CLEAN_OUTCOME,
  OUTCOME,
  POWER_LOSS,
  SHIPMENT,
  TRIP_MINUTES,
  clock,
  formatTemp,
  readings,
} from "../src/lib/demoShipment.ts";

test("both trips are two hours, one reading a minute", () => {
  assert.equal(TRIP_MINUTES, 120);
  assert.equal(POWER_LOSS.length, 121);
  assert.equal(BASELINE.length, 121);
});

test("the power loss trip matches the chart contract", () => {
  assert.equal(SHIPMENT.powerLostAt, 60);
  assert.equal(OUTCOME.warning?.at, 67);
  assert.equal(OUTCOME.warning?.temp, 4.25);
  assert.equal(OUTCOME.firstAbove, 71);
  assert.equal(OUTCOME.peakAt, 82);
  assert.equal(OUTCOME.peak, 9.4);
  assert.equal(OUTCOME.backInRange, 93);
  assert.equal(OUTCOME.minutesAbove, 22);
  assert.equal(OUTCOME.minutesInRange, 98);
});

test("exactly 5°C counts as within the limit", () => {
  assert.equal(POWER_LOSS[70], 500);
  assert.ok(OUTCOME.firstAbove > 70);
});

test("the first reading above the limit and the recovery sit either side of it", () => {
  const t = readings(true);
  assert.ok(t[OUTCOME.firstAbove - 1] <= SHIPMENT.limit);
  assert.ok(t[OUTCOME.firstAbove] > SHIPMENT.limit);
  assert.ok(t[OUTCOME.backInRange - 1] > SHIPMENT.limit);
  assert.ok(t[OUTCOME.backInRange] <= SHIPMENT.limit);
});

test("the projection at the warning is a rounded estimate, not the real lead", () => {
  assert.equal(OUTCOME.warning?.minutesToLimit, 14.4);
  assert.equal(OUTCOME.firstAbove - OUTCOME.warning.at, 4);
});

test("the normal trip never goes above the limit", () => {
  assert.equal(CLEAN_OUTCOME.minutesAbove, 0);
  assert.equal(CLEAN_OUTCOME.firstAbove, null);
  assert.equal(CLEAN_OUTCOME.warning, null);
});

test("times and temperatures are formatted consistently", () => {
  assert.equal(clock(67), "1h 07m");
  assert.equal(clock(0), "0h 00m");
  assert.equal(formatTemp(9.4), "9.4°C");
  assert.equal(formatTemp(4.25), "4.3°C");
});

test("coverage reports every minute of S2-DEMO and finds gaps", async () => {
  const { COVERAGE, coverage } = await import("../src/lib/demoShipment.ts");
  assert.deepEqual(COVERAGE, { minutes: 120, covered: 120, missing: 0, gaps: [] });
  // Five readings over a two-hour trip: 115 minutes have no evidence.
  const sparse = Array.from({ length: 121 }, (_, i) => (i < 5 ? 250 : null));
  const c = coverage(sparse);
  assert.equal(c.covered, 5);
  assert.equal(c.missing, 115);
  assert.deepEqual(c.gaps, [{ from: 5, to: 120 }]);
  const holes = coverage([1, null, null, 1, null, 1]);
  assert.deepEqual(holes.gaps, [{ from: 1, to: 3 }, { from: 4, to: 5 }]);
});
