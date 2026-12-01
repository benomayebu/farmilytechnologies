import { heroReport } from "@/lib/content/home";
import { OUTCOME, SHIPMENT, TRIP_MINUTES, formatTemp, readings } from "@/lib/demoShipment";
import ReportOutcomes from "@/components/ReportOutcomes";

/**
 * The home hero's "product moment": one sealed shipment report for the
 * S2-DEMO trip. The curve and every number come from the shared readings in
 * src/lib/demoShipment.ts, the same ones the demo on the Solution page uses.
 * Real HTML text, clearly labelled as simulated.
 */

// Chart geometry (viewBox units). Temperature axis 0 to 11 °C.
const W = 320;
const H = 96;
const T_MAX = 11;
const x = (m: number) => (m / TRIP_MINUTES) * W;
const y = (t: number) => H - (t / T_MAX) * H;

const temps = readings(true);
const points = temps.map((t, m) => `${x(m).toFixed(1)},${y(t).toFixed(1)}`).join(" ");
const limit = formatTemp(SHIPMENT.limit).replace(".0", "");
const peak = formatTemp(OUTCOME.peak);

const ariaLabel =
  `Example sealed shipment report, simulated data. Lot ${SHIPMENT.id}, ${SHIPMENT.cargo.toLowerCase()}. ` +
  `Over a ${TRIP_MINUTES / 60}-hour trip, reefer power was lost for ${SHIPMENT.powerRestoredAt - SHIPMENT.powerLostAt} minutes. ` +
  `The temperature was above the ${limit} example limit for ${OUTCOME.minutesAbove} minutes and peaked at ${peak}. ` +
  `Within the limit ${OUTCOME.minutesInRange} of ${TRIP_MINUTES} minutes. ` +
  `Temperature outcome: breach recorded. Record integrity: unchanged since sealing.`;

export default function HeroReport({ className = "" }: { className?: string }) {
  const r = heroReport;
  const stats = [
    { label: r.statLabels.peak, value: peak },
    { label: r.statLabels.above, value: `${OUTCOME.minutesAbove} min` },
    { label: r.statLabels.within, value: `${OUTCOME.minutesInRange} of ${TRIP_MINUTES} min` },
  ];
  return (
    <figure
      className={`rounded-2xl border border-paper/15 bg-paper p-5 text-ink shadow-2xl shadow-black/30 sm:p-6 ${className}`}
      aria-label={ariaLabel}
    >
      <div className="flex flex-col-reverse items-start gap-3 min-[480px]:flex-row min-[480px]:justify-between">
        <div>
          <p className="font-display text-lg leading-tight">{r.title}</p>
          <p className="mt-1 text-small text-ink/70">{r.lot}</p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-ink/20 px-2.5 py-1 text-eyebrow font-semibold uppercase text-ink/70">
          {r.simulatedLabel}
        </span>
      </div>

      <div className="mt-5">
        <div className="flex items-baseline justify-between text-xs text-ink/70">
          <span>{r.chartLabel}</span>
          <span className="text-alert">{r.limitLabel(limit)}</span>
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full overflow-visible" aria-hidden="true">
          {OUTCOME.firstAbove !== null && OUTCOME.backInRange !== null && (
            <rect
              x={x(OUTCOME.firstAbove)}
              y={0}
              width={x(OUTCOME.backInRange) - x(OUTCOME.firstAbove)}
              height={H}
              fill="var(--alert-mark)"
              opacity={0.1}
            />
          )}
          <line x1={0} y1={y(SHIPMENT.limit)} x2={W} y2={y(SHIPMENT.limit)} stroke="var(--alert)" strokeWidth={1} strokeDasharray="4 4" />
          <polyline points={points} fill="none" stroke="var(--ink)" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={x(OUTCOME.peakAt)} cy={y(OUTCOME.peak)} r={3.5} fill="var(--alert-mark)" stroke="var(--paper)" strokeWidth={1.5} />
        </svg>
        <p className="mt-2 text-small text-alert">
          {r.excursionNote(SHIPMENT.powerRestoredAt - SHIPMENT.powerLostAt, peak)}
        </p>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-xs text-ink/70">{s.label}</dt>
            <dd className="mt-1 whitespace-nowrap font-display text-base leading-tight">{s.value}</dd>
          </div>
        ))}
      </dl>

      <ReportOutcomes compact className="mt-4" />
    </figure>
  );
}
