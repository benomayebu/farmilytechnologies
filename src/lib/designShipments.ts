/**
 * The two simulated shipments behind the new design's screens. They are
 * separate from each other and from S2-DEMO (src/lib/demoShipment.ts), which
 * is the shipment in the interactive demo. Never mix their figures.
 *
 *   SIM-1060  Chilled kingfish  early warning, excursion and buyer's report
 *   SIM-1042  Chilled sea bass  readings that arrive after the report
 *
 * The readings are the design prototype's own (data.js in the Design C review
 * package), so the site's figures, its screenshots and the sample PDF agree.
 * Times are minutes after midnight, Gulf time. Simulated data.
 */

export type Reading = { at: number; temp: number; late?: boolean };

/** Where a set of readings came from, and what it can speak for. */
export type Sensor = { id: string | null; measures: "cargo air" | "product"; placement: string };

/** What every example shares. Times are when a reading was taken, not received. */
const common = {
  unit: "°C",
  timeZone: "Gulf time (UTC+4)",
  status: "simulated",
  coverageBasis: "A reading counts until the next one, for at most 15 minutes. Time without readings is unknown.",
} as const;

/** 0 is a real temperature. Readings without a usable time or value are left out. */
const usable = (r: Reading) => Number.isFinite(r.at) && Number.isFinite(r.temp) && Math.abs(r.temp) < 100;

/** Usable readings in time order. If two share a time, the first one stays. */
export function tidy(readings: readonly Reading[]): Reading[] {
  const seen = new Set<number>();
  return readings
    .filter((r) => usable(r) && !seen.has(r.at) && seen.add(r.at))
    .sort((a, b) => a.at - b.at);
}

const every5 = (start: number, temps: readonly number[]): Reading[] =>
  temps.map((temp, i) => ({ at: start + i * 5, temp }));

export const KINGFISH = {
  ...common,
  id: "SIM-1060",
  cargo: "Chilled kingfish",
  route: "Fujairah port to Al Quoz cold store",
  date: "25 December 2026",
  reportVersion: 1,
  sealed: 729,
  sensors: {
    air: { id: "SIM-S21", measures: "cargo air", placement: "In the cargo space" },
    probe: { id: "SIM-S22", measures: "product", placement: "On the product" },
  } satisfies Record<string, Sensor>,
  limit: 5,
  loaded: 540,
  delivered: 725,
  /** When the early warning screen was captured, and what it estimated. */
  warning: { at: 622, estimate: 12 },
  air: every5(542, [
    2.4, 2.5, 2.4, 2.3, 2.4, 2.5, 2.4, 2.4, 2.5, 2.4, 2.6, 2.8, 3.1, 3.4, 3.7, 4.0, 4.3, 4.6, 4.9,
    5.6, 7.0, 8.3, 8.6, 8.2, 7.1, 5.7, 4.4, 3.6, 3.1, 2.8, 2.6, 2.5, 2.4, 2.5, 2.4, 2.4, 2.5,
  ]),
  probe: every5(543, [
    1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.8, 1.9, 1.9, 1.9, 2.0, 2.0, 2.1,
    2.2, 2.3, 2.5, 2.7, 2.9, 3.0, 3.1, 3.1, 3.1, 3.0, 3.0, 2.9, 2.9, 2.8, 2.8, 2.7, 2.7, 2.6,
  ]),
} as const;

export const SEA_BASS = {
  ...common,
  id: "SIM-1042",
  cargo: "Chilled sea bass",
  sensors: { air: { id: null, measures: "cargo air", placement: "In the cargo space" } } satisfies Record<string, Sensor>,
  limit: 5,
  loaded: 1042,
  /** 19:17:40. */
  delivered: 1157 + 2 / 3,
  sealed: 1161,
  /** `late` readings reached FARMILY after the record was sealed. */
  air: every5(1047, [
    2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 2.5, 2.6, 2.7, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4,
    2.7, 2.8, 2.9, 3.0, 3.1, 2.5, 2.6, 2.7, 2.8,
  ]).map((r) => ((r.at >= 1092 && r.at <= 1117) || r.at > 1161 ? { ...r, late: true } : r)),
} as const;

/** One reading speaks for at most 15 minutes: three missed readings. */
const REACH = 15;

/** Stretches of the journey that readings cover, joined where they touch. */
export function measured(readings: readonly Reading[], delivered: number) {
  const trip = tidy(readings).filter((r) => r.at <= delivered);
  const spans: { from: number; to: number }[] = [];
  trip.forEach((r, i) => {
    const next = trip[i + 1];
    if (!next) return;
    const to = Math.min(next.at, r.at + REACH);
    const last = spans[spans.length - 1];
    if (last && last.to === r.at) last.to = to;
    else spans.push({ from: r.at, to });
  });
  return spans;
}

/** Share of the journey with readings, as a percentage with one decimal. */
export function coveragePct(readings: readonly Reading[], loaded: number, delivered: number): number {
  const minutes = measured(readings, delivered).reduce((sum, s) => sum + s.to - s.from, 0);
  return Math.round((minutes / (delivered - loaded)) * 1000) / 10;
}

export const peak = (readings: readonly Reading[]) => Math.max(...readings.map((r) => r.temp));

/** Minutes with readings, and the stretches without. */
export function coverage(readings: readonly Reading[], loaded: number, delivered: number) {
  const spans = measured(readings, delivered);
  const unknown: { from: number; to: number }[] = [];
  let at = loaded;
  for (const s of spans) {
    if (s.from > at) unknown.push({ from: at, to: s.from });
    at = s.to;
  }
  if (at < delivered) unknown.push({ from: at, to: delivered });
  const minutes = spans.reduce((sum, s) => sum + s.to - s.from, 0);
  return { minutes, total: delivered - loaded, unknown };
}

/** Longest run above the limit: from its first reading to the first one back in
 *  range, or to the last reading if it never came back. */
export function longestAbove(readings: readonly Reading[], limit: number): { from: number; to: number } | null {
  let best: { from: number; to: number } | null = null;
  let from: number | null = null;
  for (const r of readings) {
    if (r.temp > limit) from ??= r.at;
    else if (from !== null) {
      if (!best || r.at - from > best.to - best.from) best = { from, to: r.at };
      from = null;
    }
  }
  const last = readings[readings.length - 1];
  if (from !== null && (!best || last.at - from > best.to - best.from)) best = { from, to: last.at };
  return best;
}

export const formatTime = (minute: number) =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(Math.floor(minute % 60)).padStart(2, "0")}`;

function summarise(all: readonly Reading[], trip: { limit: number; loaded: number; delivered: number }) {
  const readings = tidy(all);
  const above = longestAbove(readings, trip.limit);
  return {
    peak: peak(readings),
    above,
    minutesAbove: above ? above.to - above.from : 0,
    coverage: coveragePct(readings, trip.loaded, trip.delivered),
  };
}

const kingfishAir = summarise(KINGFISH.air, KINGFISH);
export const KINGFISH_RESULT = {
  ...kingfishAir,
  probePeak: peak(KINGFISH.probe),
  // Both sensors together cover the journey the report describes.
  coverage: coveragePct([...KINGFISH.air, ...KINGFISH.probe], KINGFISH.loaded, KINGFISH.delivered),
  warningTemp: KINGFISH.air.find((r) => r.at === KINGFISH.warning.at)!.temp,
  /** Minutes from the warning screen to the first reading above the limit. */
  warningLead: kingfishAir.above!.from - KINGFISH.warning.at,
};

export const SEALED = SEA_BASS.air.filter((r) => !r.late);
export const SEA_BASS_RESULT = {
  sealed: summarise(SEALED, SEA_BASS),
  later: summarise(SEA_BASS.air, SEA_BASS),
  lateCount: SEA_BASS.air.length - SEALED.length,
};

const first = (readings: readonly Reading[]) => readings.find((r) => r.temp === peak(readings))!;
/** When each kingfish sensor first reached its highest reading. */
export const KINGFISH_PEAKS = { air: first(KINGFISH.air), probe: first(KINGFISH.probe) };
/** Both kingfish sensors together. */
export const KINGFISH_COVERAGE = coverage([...KINGFISH.air, ...KINGFISH.probe], KINGFISH.loaded, KINGFISH.delivered);
