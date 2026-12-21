/**
 * The demo's single source of truth: which step and role the visitor is on,
 * which trip is showing, how far it has played, the simulated connection
 * and whether the warning was acknowledged. Pure functions with no imports,
 * so `npm test` can check every transition without a browser.
 *
 * Everything lives in memory. Nothing here talks to a sensor, a camera, a
 * server or storage.
 *
 * Timers (playback frames, the simulated send) carry the `token` they were
 * started with. Reset and every scenario change bump the token, so a late
 * callback from an earlier run is ignored.
 */

export const ROLES = ["loading", "distributor", "buyer"] as const;
export type Role = (typeof ROLES)[number];
export type Step = 1 | 2 | 3 | 4;
export type Scenario = "none" | "normal" | "incident";
export type Connection = "online" | "offline" | "sending" | "sent";
export type Playback = "idle" | "playing" | "paused" | "done";

/** Last minute of the trip. Matches TRIP_MINUTES in demoShipment.ts. */
export const TRIP = 120;
/** The trip starts drawn up to the minute before the power loss. */
export const START = 59;

export type DemoState = {
  step: Step;
  linked: boolean;
  connection: Connection;
  scenario: Scenario;
  playback: Playback;
  /** Minutes of the trip drawn so far. */
  shown: number;
  /** The minute under the chart handle. */
  pos: number;
  acked: boolean;
  /** Opened straight at the buyer's review, not played through. */
  completedExample: boolean;
  token: number;
};

export type DemoAction =
  | { type: "link" }
  | { type: "goOffline" }
  | { type: "restore" }
  | { type: "sent"; token: number }
  | { type: "startIncident" }
  | { type: "tick"; token: number; minute: number }
  | { type: "pause" }
  | { type: "resume" }
  | { type: "fullTrip" }
  | { type: "normalTrip" }
  | { type: "inspect"; minute: number }
  | { type: "ack" }
  | { type: "goto"; step: Step }
  | { type: "role"; role: Role }
  | { type: "direct"; role: Role }
  | { type: "reset" };

export const initialState: DemoState = {
  step: 1,
  linked: false,
  connection: "online",
  scenario: "none",
  playback: "idle",
  shown: START,
  pos: START,
  acked: false,
  completedExample: false,
  token: 0,
};

export function roleOf(step: Step): Role {
  return step === 1 ? "loading" : step === 4 ? "buyer" : "distributor";
}

const FIRST_STEP: Record<Role, Step> = { loading: 1, distributor: 2, buyer: 4 };

/** Only the three known roles. Anything else, or nothing, is loading. */
export function parseRole(value: string | null | undefined): Role {
  return (ROLES as readonly string[]).includes(value ?? "") ? (value as Role) : "loading";
}

/** The same URL with ?role= set, keeping every other parameter and the hash. */
export function withRole(href: string, role: Role): string {
  const url = new URL(href);
  url.searchParams.set("role", role);
  return url.toString();
}

/** Roving focus for the role tabs: Left/Right wrap, Home/End jump. */
export function nextTab(key: string, index: number, count: number): number | null {
  if (key === "ArrowRight") return (index + 1) % count;
  if (key === "ArrowLeft") return (index - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}

/** True once a whole trip, normal or interrupted, is on screen. */
export const tripDone = (s: DemoState) => s.scenario !== "none" && s.playback === "done";

function finishTrip(s: DemoState): DemoState {
  return {
    ...s,
    scenario: s.scenario === "none" ? "incident" : s.scenario,
    playback: "done",
    shown: TRIP,
    pos: TRIP,
  };
}

/** Whatever was playing is paused when the visitor moves away from it. */
function leaveTrip(s: DemoState): DemoState {
  return s.playback === "playing" ? { ...s, playback: "paused" } : s;
}

export function demoReducer(s: DemoState, a: DemoAction): DemoState {
  switch (a.type) {
    case "link":
      return s.linked ? s : { ...s, linked: true };

    case "goOffline":
      return s.linked && s.connection === "online" ? { ...s, connection: "offline" } : s;

    case "restore":
      // A second press while sending does nothing.
      return s.connection === "offline" ? { ...s, connection: "sending" } : s;

    case "sent":
      return a.token === s.token && s.connection === "sending" ? { ...s, connection: "sent" } : s;

    case "startIncident":
      if (s.playback === "playing") return s;
      return {
        ...s,
        linked: true,
        scenario: "incident",
        playback: "playing",
        shown: START,
        pos: START,
        acked: false,
        completedExample: false,
        token: s.token + 1,
      };

    case "tick": {
      if (a.token !== s.token || s.playback !== "playing" || s.scenario !== "incident") return s;
      const shown = Math.min(TRIP, Math.max(s.shown, Math.round(a.minute)));
      return { ...s, shown, pos: shown, playback: shown >= TRIP ? "done" : "playing" };
    }

    case "pause":
      return s.playback === "playing" ? { ...s, playback: "paused" } : s;

    case "resume":
      return s.playback === "paused" ? { ...s, playback: "playing" } : s;

    case "fullTrip":
      return finishTrip({ ...s, linked: true });

    case "normalTrip":
      return {
        ...s,
        linked: true,
        scenario: "normal",
        playback: "done",
        shown: TRIP,
        pos: TRIP,
        acked: false,
        completedExample: false,
        token: s.token + 1,
      };

    case "inspect": {
      const base = s.playback === "playing" ? finishTrip(s) : s;
      return { ...base, pos: Math.max(0, Math.min(base.shown, Math.round(a.minute))) };
    }

    case "ack":
      // Acknowledging records a simulated action. The incident stays.
      return s.scenario === "incident" && tripDone(s) ? { ...s, acked: true } : s;

    case "goto": {
      if (a.step === s.step) return s;
      let next: DemoState = { ...leaveTrip(s), step: a.step };
      if (a.step > 1) next.linked = true;
      // The warning and the review need the whole trip.
      if (a.step >= 3 && !tripDone(next)) next = finishTrip(next);
      return next;
    }

    case "role": {
      const step = FIRST_STEP[a.role];
      if (roleOf(s.step) === a.role) return s;
      let next: DemoState = { ...leaveTrip(s), step };
      if (step > 1) next.linked = true;
      if (a.role === "buyer" && !tripDone(next)) {
        // Opened early: jump to the completed incident, and say so.
        next = { ...finishTrip(next), completedExample: true };
      }
      return next;
    }

    case "direct": {
      const fresh = { ...initialState, token: s.token + 1 };
      return demoReducer(fresh, { type: "role", role: a.role });
    }

    case "reset":
      return { ...initialState, token: s.token + 1 };
  }
}
