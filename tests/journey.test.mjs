// The five chapters, the addresses they use, and the pallet's stills.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { CHAPTERS, PALLET, chapterOfRole, clampFrame, palletAngle, viewOf } from "../src/lib/journey.ts";
import { parseRole } from "../src/lib/demoState.ts";
import { COVERAGE, OUTCOME } from "../src/lib/demoShipment.ts";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const file = (p) => new URL(`../public/images/inside/${p}`, import.meta.url);

test("the chapters run Dock, Inside, Sensor, Trip, Buyer", () => {
  assert.deepEqual(CHAPTERS.map((c) => c.label), ["Dock", "Inside", "Sensor", "Trip", "Buyer"]);
});

test("every chapter link opens the chapter it names", () => {
  for (const c of CHAPTERS) {
    const url = new URL(c.href, "https://example.test");
    if (url.hash === "#demo") assert.equal(chapterOfRole(parseRole(url.searchParams.get("role"))), c.key);
    else if (c.key !== "dock") assert.equal(viewOf(url.hash), c.key);
    else assert.equal(url.pathname, "/");
  }
});

test("only the truck's own addresses change the truck view", () => {
  assert.equal(viewOf("#rotate"), "rotate");
  for (const h of ["", "#demo", "#buyer-report", "#main", "#constructor"]) assert.equal(viewOf(h), null);
});

test("turning stops at both ends and starts from the photo's side", () => {
  assert.equal(clampFrame(-1), 0);
  assert.equal(clampFrame(PALLET.count), PALLET.count - 1);
  assert.equal(palletAngle(PALLET.start), -25);
});

test("every still exists and has a sensor position on screen", () => {
  const at = JSON.parse(read("src/lib/palletSensor.json"));
  assert.equal(at.length, PALLET.count);
  for (let i = 0; i < PALLET.count; i++) {
    assert.ok(existsSync(file(`pallet/${String(i).padStart(2, "0")}.webp`)));
    // Phones crop the wide picture to 4:3, so stay inside the middle 75%.
    assert.ok(at[i][0] > 15 && at[i][0] < 85 && at[i][1] > 5 && at[i][1] < 95);
  }
});

test("the pictures stay inside the agreed sizes", () => {
  assert.ok(statSync(file("dock.webp")).size < 180_000);
  let all = 0;
  for (let i = 0; i < PALLET.count; i++) all += statSync(file(`pallet/${String(i).padStart(2, "0")}.webp`)).size;
  assert.ok(all < 1_500_000, `${all} bytes`);
});

test("figures repeated in plain text match the shipment", () => {
  const text = read("src/lib/content/howItWorksDemo.ts") + read("src/lib/content/solution.ts") + read("src/lib/content/home.ts");
  assert.equal(COVERAGE.missing, 0);
  for (const [, t] of text.matchAll(/(\d+\.\d) ?°C/g)) assert.equal(Number(t), OUTCOME.peak);
  for (const [, m] of text.matchAll(/for (\d+) minutes/g)) assert.equal(Number(m), OUTCOME.minutesAbove);
  assert.ok(!/agreed limit/.test(text), "the limit is an example, never agreed or legal");
});
