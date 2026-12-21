// Checks the demo's state model: direct entry, reset during playback,
// offline recovery, duplicate clicks, keyboard tabs, expired timers,
// changing scenario and the normal buyer state.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  START,
  TRIP,
  demoReducer,
  initialState,
  nextTab,
  parseRole,
  roleOf,
  tripDone,
  withRole,
} from "../src/lib/demoState.ts";
import { TRIP_MINUTES, SHIPMENT } from "../src/lib/demoShipment.ts";

const run = (actions, from = initialState) => actions.reduce(demoReducer, from);

test("the state model and the readings agree on the trip", () => {
  assert.equal(TRIP, TRIP_MINUTES);
  assert.equal(START, SHIPMENT.powerLostAt - 1);
});

test("a fresh demo starts at loading with nothing linked or played", () => {
  assert.equal(roleOf(initialState.step), "loading");
  assert.equal(initialState.scenario, "none");
  assert.equal(initialState.connection, "online");
  assert.equal(tripDone(initialState), false);
});

test("role values: only the three roles, anything else is loading", () => {
  assert.equal(parseRole("buyer"), "buyer");
  assert.equal(parseRole("distributor"), "distributor");
  assert.equal(parseRole("Buyer"), "loading");
  assert.equal(parseRole("<script>"), "loading");
  assert.equal(parseRole(null), "loading");
});

test("setting the role keeps other parameters and the hash", () => {
  const url = withRole("https://x.test/solution?utm_source=mail&role=loading#demo", "buyer");
  const u = new URL(url);
  assert.equal(u.searchParams.get("role"), "buyer");
  assert.equal(u.searchParams.get("utm_source"), "mail");
  assert.equal(u.hash, "#demo");
});

test("direct buyer entry opens the completed incident and says so", () => {
  const s = run([{ type: "direct", role: "buyer" }]);
  assert.equal(s.step, 4);
  assert.equal(s.scenario, "incident");
  assert.equal(s.playback, "done");
  assert.equal(s.shown, TRIP);
  assert.equal(s.completedExample, true);
});

test("direct distributor entry waits at the trip, linked, nothing played", () => {
  const s = run([{ type: "direct", role: "distributor" }]);
  assert.equal(s.step, 2);
  assert.equal(s.linked, true);
  assert.equal(s.scenario, "none");
  assert.equal(s.completedExample, false);
});

test("reset during playback stops it, and late frames are ignored", () => {
  const playing = run([{ type: "link" }, { type: "goto", step: 2 }, { type: "startIncident" }]);
  assert.equal(playing.playback, "playing");
  const oldToken = playing.token;
  const reset = demoReducer(playing, { type: "reset" });
  assert.deepEqual({ ...reset, token: 0 }, initialState);
  const late = demoReducer(reset, { type: "tick", token: oldToken, minute: 90 });
  assert.equal(late, reset);
});

test("offline recovery: saved, sending, then sent only on the simulated reply", () => {
  let s = run([{ type: "link" }, { type: "goOffline" }]);
  assert.equal(s.connection, "offline");
  s = demoReducer(s, { type: "restore" });
  assert.equal(s.connection, "sending");
  s = demoReducer(s, { type: "sent", token: s.token });
  assert.equal(s.connection, "sent");
});

test("going offline needs a linked sensor", () => {
  assert.equal(demoReducer(initialState, { type: "goOffline" }).connection, "online");
});

test("duplicate clicks change nothing", () => {
  const sending = run([{ type: "link" }, { type: "goOffline" }, { type: "restore" }]);
  assert.equal(demoReducer(sending, { type: "restore" }), sending);
  const playing = run([{ type: "link" }, { type: "goto", step: 2 }, { type: "startIncident" }]);
  assert.equal(demoReducer(playing, { type: "startIncident" }), playing);
  const linked = run([{ type: "link" }]);
  assert.equal(demoReducer(linked, { type: "link" }), linked);
});

test("an expired send timer cannot confirm after a reset", () => {
  const sending = run([{ type: "link" }, { type: "goOffline" }, { type: "restore" }]);
  const after = run([{ type: "reset" }, { type: "link" }, { type: "goOffline" }, { type: "restore" }], sending);
  const stale = demoReducer(after, { type: "sent", token: sending.token });
  assert.equal(stale.connection, "sending");
});

test("a frame from the incident cannot change the normal trip", () => {
  const playing = run([{ type: "link" }, { type: "goto", step: 2 }, { type: "startIncident" }]);
  const normal = demoReducer(playing, { type: "normalTrip" });
  const stale = demoReducer(normal, { type: "tick", token: playing.token, minute: 80 });
  assert.equal(stale, normal);
  assert.equal(stale.scenario, "normal");
});

test("changing scenario clears the acknowledgement", () => {
  const acked = run([{ type: "direct", role: "distributor" }, { type: "fullTrip" }, { type: "ack" }]);
  assert.equal(acked.acked, true);
  const normal = demoReducer(acked, { type: "normalTrip" });
  assert.equal(normal.acked, false);
  assert.equal(normal.scenario, "normal");
});

test("the normal trip cannot be acknowledged as an incident", () => {
  const s = run([{ type: "direct", role: "distributor" }, { type: "normalTrip" }, { type: "ack" }]);
  assert.equal(s.acked, false);
});

test("normal buyer state: switching roles keeps the normal trip", () => {
  const s = run([{ type: "direct", role: "distributor" }, { type: "normalTrip" }, { type: "role", role: "buyer" }]);
  assert.equal(s.step, 4);
  assert.equal(s.scenario, "normal");
  assert.equal(s.completedExample, false);
});

test("switching away pauses playback, and buyer jumps to the full trip", () => {
  const playing = run([{ type: "direct", role: "distributor" }, { type: "startIncident" }, { type: "tick", token: 1 + 1, minute: 70 }]);
  const loading = demoReducer(playing, { type: "role", role: "loading" });
  assert.equal(loading.playback, "paused");
  const buyer = demoReducer(playing, { type: "role", role: "buyer" });
  assert.equal(buyer.playback, "done");
  assert.equal(buyer.shown, TRIP);
});

test("playback ticks only move forward and finish at the end", () => {
  let s = run([{ type: "direct", role: "distributor" }, { type: "startIncident" }]);
  s = demoReducer(s, { type: "tick", token: s.token, minute: 80 });
  s = demoReducer(s, { type: "tick", token: s.token, minute: 70 });
  assert.equal(s.shown, 80);
  s = demoReducer(s, { type: "tick", token: s.token, minute: TRIP });
  assert.equal(s.playback, "done");
});

test("pause and resume", () => {
  let s = run([{ type: "direct", role: "distributor" }, { type: "startIncident" }]);
  s = demoReducer(s, { type: "pause" });
  assert.equal(s.playback, "paused");
  assert.equal(demoReducer(s, { type: "tick", token: s.token, minute: 90 }).shown, START);
  s = demoReducer(s, { type: "resume" });
  assert.equal(s.playback, "playing");
});

test("the chart handle stays within what has been drawn", () => {
  const s = run([{ type: "direct", role: "distributor" }, { type: "fullTrip" }, { type: "inspect", minute: 500 }]);
  assert.equal(s.pos, TRIP);
  assert.equal(demoReducer(s, { type: "inspect", minute: -4 }).pos, 0);
});

test("keyboard tabs: arrows wrap, Home and End jump, other keys ignored", () => {
  assert.equal(nextTab("ArrowRight", 2, 3), 0);
  assert.equal(nextTab("ArrowLeft", 0, 3), 2);
  assert.equal(nextTab("Home", 2, 3), 0);
  assert.equal(nextTab("End", 0, 3), 2);
  assert.equal(nextTab("Enter", 1, 3), null);
});
