// The two shipments behind the new screens, checked against the figures in
// their own screenshots and PDF.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { KINGFISH, KINGFISH_RESULT, SEA_BASS_RESULT, SEALED, formatTime, measured } from "../src/lib/designShipments.ts";
import { KINGFISH_COVERAGE, KINGFISH_PEAKS, SEA_BASS, coverage, longestAbove, tidy } from "../src/lib/designShipments.ts";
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

test("the peaks carry their own times, and four minutes stay unknown", () => {
  const { air, probe } = KINGFISH_PEAKS;
  assert.deepEqual([air.temp, formatTime(air.at), probe.temp, formatTime(probe.at)], [8.6, "10:52", 3.1, "11:08"]);
  assert.deepEqual(KINGFISH_COVERAGE, { minutes: 181, total: 185, unknown: [{ from: 540, to: 542 }, { from: 723, to: 725 }] });
});

// Each kind of bad data on its own, so a failure says which one broke.
const at = (...pairs) => pairs.map(([m, temp]) => ({ at: m, temp }));
test("missing readings are unknown, never filled in", () => {
  assert.deepEqual(coverage(at([0, 2], [5, 2], [50, 2], [55, 2]), 0, 60).unknown, [{ from: 20, to: 50 }, { from: 55, to: 60 }]);
  assert.deepEqual(coverage([], 0, 60), { minutes: 0, total: 60, unknown: [{ from: 0, to: 60 }] });
});
test("zero degrees is a reading, not a missing one", () => {
  assert.deepEqual(tidy(at([0, 0], [5, -0.5])), at([0, 0], [5, -0.5]));
  assert.equal(coverage(at([0, 0], [5, 0]), 0, 5).minutes, 5);
});
test("invalid readings are left out", () => {
  assert.deepEqual(tidy(at([0, 2], [5, NaN], [10, Infinity], [15, 850], [NaN, 3], [20, null], [25, 3])), at([0, 2], [25, 3]));
});
test("readings out of order give the same result", () => {
  const mixed = [...KINGFISH.air].reverse();
  assert.deepEqual(tidy(mixed), [...KINGFISH.air]);
  assert.equal(coverage(mixed, 540, 725).minutes, coverage(KINGFISH.air, 540, 725).minutes);
});
test("delayed readings change the later result, never the sealed one", () => {
  assert.ok(SEALED.every((r) => !r.late));
  assert.equal(SEALED.length + SEA_BASS_RESULT.lateCount, SEA_BASS.air.length);
  assert.equal(SEA_BASS_RESULT.sealed.above, null);
});
test("a run that never comes back down still counts", () => {
  assert.deepEqual(longestAbove(at([0, 2], [5, 6], [10, 7]), 5), { from: 5, to: 10 });
});

test("the redesign's wording never types a temperature or a share", () => {
  const text = read("src/lib/content/story.ts");
  assert.deepEqual([...text.matchAll(/\d+(\.\d)? ?°C|\d+(\.\d)?%/g)].map((m) => m[0]), []);
  // Goals and proposals only: no result, customer or certificate may be claimed.
  assert.ok(!/guarantee|certif|complian|proven|trusted by|saves? you|real[- ]time|AI-powered/i.test(text));
});

test("the status wording for Research matches items that exist", async () => {
  const { statusItems } = await import("../src/lib/content/story.ts");
  const { status } = await import("../src/lib/content/solution.ts");
  const all = status.groups.flatMap((g) => g.items);
  for (const k of Object.keys(statusItems)) assert.ok(all.includes(k), k);
});
