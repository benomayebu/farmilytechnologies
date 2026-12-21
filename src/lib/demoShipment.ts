/**
 * The one shipment the site shows: S2-DEMO, chilled seafood.
 *
 * Every chart, number and event on the home page and in the demo comes from
 * these readings, so they cannot disagree. The readings are the FARMILY
 * simulator's power_loss scenario (S2), seed 42: a 2-hour trip with one
 * reading a minute, in hundredths of a degree, exactly as the simulator sends
 * them. BASELINE is the same trip with the power left on.
 *
 * To regenerate: tools/simulator in the farmily repo, `_series(start, 60, 2,
 * Random(42), 0)`, with and without `_power_curve`.
 *
 * Simulated data. Always shown with a "Simulated data" label.
 */

export const BASELINE = [
  255, 251, 246, 245, 243, 241, 238, 234, 239, 242, 238, 242,
  243, 238, 233, 229, 227, 225, 228, 232, 227, 230, 228, 233,
  236, 237, 235, 237, 241, 240, 235, 232, 233, 233, 232, 229,
  227, 227, 223, 219, 220, 216, 216, 216, 220, 219, 214, 216,
  219, 215, 216, 212, 215, 214, 219, 223, 223, 227, 225, 221,
  216, 221, 219, 218, 214, 212, 208, 209, 208, 210, 215, 215,
  212, 212, 212, 210, 215, 214, 219, 224, 220, 224, 229, 226,
  229, 227, 224, 226, 227, 226, 231, 234, 232, 237, 237, 232,
  230, 225, 225, 226, 225, 221, 219, 223, 223, 221, 226, 228,
  229, 234, 236, 233, 232, 229, 227, 230, 233, 232, 236, 237,
  241,
] as const;

export const POWER_LOSS = [
  255, 251, 246, 245, 243, 241, 238, 234, 239, 242, 238, 242,
  243, 238, 233, 229, 227, 225, 228, 232, 227, 230, 228, 233,
  236, 237, 235, 237, 241, 240, 235, 232, 233, 233, 232, 229,
  227, 227, 223, 219, 220, 216, 216, 216, 220, 219, 214, 216,
  219, 215, 216, 212, 215, 214, 219, 223, 223, 227, 225, 221,
  250, 275, 300, 325, 350, 375, 400, 425, 450, 475, 500, 540,
  580, 620, 660, 700, 740, 780, 820, 860, 900, 920, 940, 900,
  840, 780, 720, 660, 600, 560, 530, 510, 502, 490, 460, 430,
  400, 370, 340, 310, 280, 221, 219, 223, 223, 221, 226, 228,
  229, 234, 236, 233, 232, 229, 227, 230, 233, 232, 236, 237,
  241,
] as const;

export const SHIPMENT = {
  id: "S2-DEMO",
  cargo: "Chilled seafood",
  sensor: "FM-DEMO-1",
  /** Example upper limit for this shipment, in °C. */
  limit: 5,
  /** Minutes from loading. */
  powerLostAt: 60,
  powerRestoredAt: 82,
} as const;

export const TRIP_MINUTES = POWER_LOSS.length - 1;

const LIMIT_HUNDREDTHS = SHIPMENT.limit * 100;

/** Readings in °C for the trip, with or without the power loss. */
export function readings(powerLoss: boolean): number[] {
  return (powerLoss ? POWER_LOSS : BASELINE).map((h) => h / 100);
}

// The early warning: the straight-line projection the FARMILY backend uses
// (spec 7.4, ADR 0012), worked out at each reading. Least-squares slope over
// the last 30 minutes (at least 4 readings); it warns when the slope is above
// 0.05 °C a minute, the newest 4 readings are still rising, the reading is
// still under the limit, and the line reaches the limit within 40 minutes.
function slope(points: readonly number[], from: number, to: number): number {
  const n = to - from + 1;
  let sx = 0, sy = 0, sxy = 0, sxx = 0;
  for (let i = from; i <= to; i++) {
    const x = i - from;
    const y = points[i] / 100;
    sx += x; sy += y; sxy += x * y; sxx += x * x;
  }
  const d = n * sxx - sx * sx;
  return d === 0 ? 0 : Math.round(((n * sxy - sx * sy) / d) * 1e4) / 1e4;
}

function firstWarning(points: readonly number[]) {
  for (let i = 3; i < points.length; i++) {
    const current = points[i] / 100;
    const s = slope(points, Math.max(0, i - 29), i);
    const recent = slope(points, i - 3, i);
    if (s <= 0.05 || current >= SHIPMENT.limit || recent <= 0) continue;
    const minutesToLimit = Math.round(((SHIPMENT.limit - current) / s) * 10) / 10;
    if (minutesToLimit <= 40) return { at: i, temp: current, slope: s, minutesToLimit };
  }
  return null;
}

function summarise(points: readonly number[]) {
  // Each reading stands for the minute after it (spec 7.5).
  const above: number[] = [];
  for (let i = 0; i < points.length - 1; i++) if (points[i] > LIMIT_HUNDREDTHS) above.push(i);
  const peak = Math.max(...points);
  return {
    peak: peak / 100,
    peakAt: points.indexOf(peak),
    minutesAbove: above.length,
    minutesInRange: TRIP_MINUTES - above.length,
    firstAbove: above[0] ?? null,
    backInRange: above.length ? above[above.length - 1] + 1 : null,
    warning: firstWarning(points),
  };
}

/** What happened on the trip with the power loss. */
export const OUTCOME = summarise(POWER_LOSS);
/** The same trip with the power left on. */
export const CLEAN_OUTCOME = summarise(BASELINE);

/** "1h 07m" for minute 67. */
export function clock(minute: number): string {
  const m = Math.round(minute);
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`;
}

export const formatTemp = (c: number) => `${c.toFixed(1)}°C`;

/**
 * How much of the trip the readings cover. A missing reading is null; each
 * reading stands for the minute after it, so a null minute has no evidence.
 * S2-DEMO has no gaps, but the buyer's evidence panel reports coverage from
 * the data rather than assuming it.
 */
export function coverage(points: readonly (number | null)[]) {
  const minutes = points.length - 1;
  const gaps: { from: number; to: number }[] = [];
  for (let i = 0; i < minutes; i++) {
    if (points[i] !== null) continue;
    const last = gaps[gaps.length - 1];
    if (last && last.to === i) last.to = i + 1;
    else gaps.push({ from: i, to: i + 1 });
  }
  const missing = gaps.reduce((n, g) => n + g.to - g.from, 0);
  return { minutes, covered: minutes - missing, missing, gaps };
}

/** Coverage of the S2-DEMO trip. Both versions share the same readings grid. */
export const COVERAGE = coverage(POWER_LOSS);
