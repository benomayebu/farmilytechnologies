// The two shipments behind the new screens, checked against the figures in
// their own screenshots and PDF.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { KINGFISH, KINGFISH_RESULT, SEA_BASS_RESULT, SEALED, formatTime, measured } from "../src/lib/designShipments.ts";
import { SEA_BASS } from "../src/lib/designShipments.ts";
import { REASONS, reasonLabel } from "../src/lib/content/contact.ts";
import { STEPS, stepFromHash } from "../src/lib/content/showcase.ts";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("SIM-1060 gives the figures printed in its report", () => {
  const r = KINGFISH_RESULT;
  assert.deepEqual([r.peak, r.probePeak, r.minutesAbove, r.coverage], [8.6, 3.1, 35, 97.8]);
  assert.deepEqual([formatTime(r.above.from), formatTime(r.above.to)], ["10:37", "11:12"]);
  assert.equal(r.warningTemp, 4.3);
  assert.equal(r.warningLead, 15);
  assert.equal(KINGFISH.air.length + KINGFISH.probe.length, 74);
});

test("SIM-1042 gives both results of its comparison screen", () => {
  const { sealed, later, lateCount } = SEA_BASS_RESULT;
  assert.deepEqual([sealed.peak, sealed.minutesAbove, sealed.coverage], [3.1, 0, 77.8]);
  assert.deepEqual([later.peak, later.minutesAbove, later.coverage], [9.4, 30, 95.1]);
  assert.equal(lateCount, 7);
});

test("the sealed record shows its gap as unknown, not as in range", () => {
  assert.deepEqual(measured(SEALED, SEA_BASS.delivered), [{ from: 1047, to: 1102 }, { from: 1122, to: 1157 }]);
});

test("the three shipments never share a figure in the same block", () => {
  const text = read("src/lib/content/showcase.ts");
  // Temperatures are worked out from the readings, never typed into the wording.
  assert.deepEqual([...text.matchAll(/\d+\.\d ?°C|\d+(\.\d)?%/g)].map((m) => m[0]), []);
  for (const s of STEPS) assert.ok(!/S2-DEMO|SIM-1042/.test(s.body));
});

test("every step has its picture, and links choose the right one", () => {
  assert.equal(STEPS.length, 7);
  for (const s of STEPS) for (const i of [s.phone, s.chart]) if (i) assert.ok(existsSync(new URL(`../public${i.src}`, import.meta.url)), i.src);
  assert.equal(stepFromHash("#step-4"), 3);
  for (const h of ["", "#step-0", "#step-8", "#step-", "#demo", "#step-4x"]) assert.equal(stepFromHash(h), null);
});

test("contact links choose a reason the form offers, and nothing else", () => {
  assert.equal(reasonLabel("pilot"), "Pilot enquiry");
  for (const bad of [null, "", "toString", "<b>"]) assert.equal(reasonLabel(bad), null);
  const linked = [...(read("src/lib/content/showcase.ts") + read("src/lib/content/home.ts") + read("src/lib/content/contact.ts")).matchAll(/\/contact\?reason=(\w+)/g)].map((m) => m[1]);
  assert.ok(linked.length >= 2);
  for (const k of linked) assert.ok(REASONS.some((r) => r.key === k), k);
});

test("the sample report is there and says it is simulated", () => {
  assert.ok(existsSync(new URL("../public/reports/farmily-sample-buyer-report-simulated.pdf", import.meta.url)));
});
