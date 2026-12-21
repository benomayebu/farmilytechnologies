"use client";

import { useRef, useState } from "react";
import SimulatedBadge from "@/components/ui/SimulatedBadge";
import { chart } from "@/lib/content/howItWorksDemo";
import {
  OUTCOME,
  SHIPMENT,
  TRIP_MINUTES,
  clock,
  formatTemp,
  readings,
} from "@/lib/demoShipment";

/**
 * The S2-DEMO temperature line, drawn as far as the trip has got (`shown`,
 * in minutes). The handle (`pos`) can be dragged, or moved with the arrow
 * keys, to any minute already shown.
 *
 * Labels are HTML, not SVG text, so they keep a readable size when the chart
 * shrinks on a phone.
 */

const X0 = 40;
const X1 = 980;
const Y0 = 16;
const Y1 = 200;
const T_MAX = 12;
const VB_H = 210;
const x = (m: number) => X0 + (m / TRIP_MINUTES) * (X1 - X0);
const y = (t: number) => Y1 - (Math.min(t, T_MAX) / T_MAX) * (Y1 - Y0);

const DANGER = "var(--alert-mark)";
const WARN = "var(--wheat)";
const OK = "var(--teal)";

export type ChartStatus = keyof typeof chart.status;

export function statusAt(minute: number, fault: boolean): ChartStatus {
  if (!fault || minute < SHIPMENT.powerLostAt) return "inRange";
  const w = OUTCOME.warning?.at ?? Infinity;
  if (OUTCOME.backInRange !== null && minute >= OUTCOME.backInRange) return "backInRange";
  if (OUTCOME.firstAbove !== null && minute >= OUTCOME.firstAbove) return "aboveLimit";
  if (minute >= w) return "warned";
  return "powerLost";
}

const STATUS_COLOR: Record<ChartStatus, string> = {
  inRange: OK,
  powerLost: WARN,
  warned: WARN,
  aboveLimit: DANGER,
  backInRange: OK,
};

const limitText = formatTemp(SHIPMENT.limit).replace(".0", "");

/** The trip's events, in order, for the list under the chart. */
export const EVENTS = [
  { at: SHIPMENT.powerLostAt, text: chart.events.powerLost },
  ...(OUTCOME.warning ? [{ at: OUTCOME.warning.at, text: chart.events.warned }] : []),
  ...(OUTCOME.firstAbove !== null ? [{ at: OUTCOME.firstAbove, text: chart.events.above(limitText) }] : []),
  { at: SHIPMENT.powerRestoredAt, text: chart.events.restored(formatTemp(OUTCOME.peak)) },
  ...(OUTCOME.backInRange !== null ? [{ at: OUTCOME.backInRange, text: chart.events.back }] : []),
];

function paths(temps: number[], shown: number) {
  const cool: string[] = [];
  const hot: string[] = [];
  let prev: "cool" | "hot" | null = null;
  const pt = (m: number) => `${x(m).toFixed(1)} ${y(temps[m]).toFixed(1)}`;
  for (let m = 0; m <= shown; m++) {
    const key = temps[m] > SHIPMENT.limit ? "hot" : "cool";
    const run = key === "hot" ? hot : cool;
    if (m === 0) run.push(`M${pt(m)}`);
    // A new run starts from the previous point, so the line has no breaks.
    else if (key !== prev) run.push(`M${pt(m - 1)} L${pt(m)}`);
    else run.push(`L${pt(m)}`);
    prev = key;
  }
  return { cool: cool.join(" "), hot: hot.join(" ") };
}

const FIRST_HOUR = readings(false).slice(0, SHIPMENT.powerLostAt + 1);

export default function ShipmentChart({
  fault,
  shown,
  pos,
  onPosChange,
}: {
  fault: boolean;
  /** Minutes of the trip drawn so far. */
  shown: number;
  /** The minute under the handle. */
  pos: number;
  onPosChange: (minute: number) => void;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState(false);
  const temps = readings(fault);
  const { cool, hot } = paths(temps, shown);
  const minute = Math.min(Math.round(pos), shown);
  const temp = temps[minute];
  const status = statusAt(minute, fault);
  const color = STATUS_COLOR[status];
  const finished = shown >= TRIP_MINUTES;

  function fromClientX(clientX: number) {
    const el = svgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const vx = ((clientX - rect.left) / rect.width) * 1000;
    const m = Math.round(((vx - X0) / (X1 - X0)) * TRIP_MINUTES);
    onPosChange(Math.max(0, Math.min(shown, m)));
  }

  const summary = finished && fault
    ? chart.summaryAfter(
        limitText,
        formatTemp(OUTCOME.peak),
        OUTCOME.minutesAbove,
        clock(OUTCOME.firstAbove ?? 0),
        clock(OUTCOME.backInRange ?? 0),
      )
    : finished
    ? chart.summaryNormal(formatTemp(Math.min(...temps)), formatTemp(Math.max(...temps)), limitText)
    : chart.summaryBefore(
        formatTemp(Math.min(...FIRST_HOUR)),
        formatTemp(Math.max(...FIRST_HOUR)),
        limitText,
      );

  return (
    <div className="rounded-2xl border border-line/20 bg-ink-soft p-5 text-paper sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-eyebrow font-semibold uppercase text-paper/70">
              {chart.title(SHIPMENT.id)}
            </p>
            <SimulatedBadge tone="paper" />
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
            <span className="font-display text-4xl tabular-nums sm:text-5xl">{formatTemp(temp)}</span>
            <span className="text-body text-paper/70">at {clock(minute)}</span>
          </div>
          <p className="mt-1.5 text-small text-wheat-light">{chart.limitLabel(limitText)}</p>
        </div>
        <div className="flex items-center gap-2.5 rounded-full border border-paper/15 px-4 py-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-200" style={{ backgroundColor: color }} />
          <span className="whitespace-nowrap text-body font-medium">{chart.status[status]}</span>
        </div>
      </div>

      {/* The chart stretches to a fixed height so it stays tall enough to
          read on a phone; strokes keep their width and the handle dot is
          HTML, so neither distorts. */}
      <div className="relative mt-6">
      <svg
        ref={svgRef}
        viewBox={`0 0 1000 ${VB_H}`}
        preserveAspectRatio="none"
        role="slider"
        tabIndex={0}
        aria-label={chart.sliderLabel}
        aria-valuemin={0}
        aria-valuemax={shown}
        aria-valuenow={minute}
        aria-valuetext={`${clock(minute)}, ${formatTemp(temp)}, ${chart.status[status]}`}
        className="block h-44 w-full touch-none outline-none sm:h-56 focus-visible:ring-2 focus-visible:ring-wheat focus-visible:ring-offset-4 focus-visible:ring-offset-ink-soft"
        style={{ overflow: "visible", cursor: "ew-resize" }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          fromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) fromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 10 : 1;
          const next =
            e.key === "ArrowRight" || e.key === "ArrowUp" ? minute + step
            : e.key === "ArrowLeft" || e.key === "ArrowDown" ? minute - step
            : e.key === "Home" ? 0
            : e.key === "End" ? shown
            : null;
          if (next === null) return;
          e.preventDefault();
          onPosChange(Math.max(0, Math.min(shown, next)));
        }}
      >
        <line x1={X0} y1={Y1} x2={X1} y2={Y1} stroke="var(--paper)" strokeOpacity={0.2} strokeWidth={2} vectorEffect="non-scaling-stroke" />
        <line x1={X0} y1={y(SHIPMENT.limit)} x2={X1} y2={y(SHIPMENT.limit)} stroke={WARN} strokeWidth={2} strokeDasharray="8 8" opacity={0.7} vectorEffect="non-scaling-stroke" />
        {fault && shown >= SHIPMENT.powerLostAt && (
          <line x1={x(SHIPMENT.powerLostAt)} y1={Y0} x2={x(SHIPMENT.powerLostAt)} y2={Y1} stroke="var(--paper)" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="3 6" vectorEffect="non-scaling-stroke" />
        )}
        <path d={cool} stroke={OK} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {hot && <path d={hot} stroke={DANGER} strokeWidth={3} fill="none" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />}
        <line x1={x(minute)} y1={Y0 - 6} x2={x(minute)} y2={Y1 + 4} stroke="var(--paper)" strokeWidth={2} opacity={0.4} vectorEffect="non-scaling-stroke" />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink-soft"
        style={{ left: `${x(minute) / 10}%`, top: `${(y(temp) / VB_H) * 100}%`, backgroundColor: color }}
      />
      </div>

      <div className="mt-2 flex justify-between pl-[4%] text-small text-paper/70">
        {chart.axis.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>

      <p className="mt-5 text-body text-paper">{summary}</p>

      {fault && (
        <ol className="mt-4 grid gap-x-8 gap-y-2 text-small sm:grid-cols-2">
          {EVENTS.filter((e) => e.at <= shown).map((e) => (
            <li key={e.at + e.text} className="animate-fade-in flex gap-3">
              <span className="w-16 shrink-0 tabular-nums text-paper/70">{clock(e.at)}</span>
              <span className="text-paper">{e.text}</span>
            </li>
          ))}
        </ol>
      )}

      {/* The same readings as text, for anyone who can't use the chart. */}
      <details className="group mt-5 border-t border-paper/15 pt-3 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4">
          {chart.tableToggle}
        </summary>
        <div className="mt-2 max-h-72 overflow-y-auto rounded-lg">
          <table className="w-full text-left text-small tabular-nums">
            <caption className="sr-only">{chart.tableCaption}</caption>
            <thead>
              <tr className="text-paper/70">
                <th scope="col" className="py-2 pr-4 font-medium">{chart.tableTime}</th>
                <th scope="col" className="py-2 font-medium">{chart.tableTemp}</th>
              </tr>
            </thead>
            <tbody>
              {temps
                .map((t, m) => ({ t, m }))
                .filter(({ m }) => m <= shown && (m % 5 === 0 || m === shown))
                .map(({ t, m }) => (
                  <tr key={m} className="border-t border-paper/10">
                    <td className="py-1.5 pr-4">{clock(m)}</td>
                    <td className="py-1.5">{formatTemp(t)}{t > SHIPMENT.limit ? ` (above ${limitText})` : ""}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
