import SimulatedBadge from "@/components/ui/SimulatedBadge";
import ReportOutcomes from "@/components/ReportOutcomes";
import { OUTCOME, SHIPMENT, TRIP_MINUTES, clock, formatTemp, readings } from "@/lib/demoShipment";

/**
 * The lot view for the S2-DEMO shipment, drawn from the same readings as the
 * home hero and the demo below it on the Solution page.
 */

const W = 600;
const H = 180;
const PAD_L = 40;
const PAD_R = 20;
const T_MAX = 11;
const x = (m: number) => PAD_L + (m / TRIP_MINUTES) * (W - PAD_L - PAD_R);
const y = (t: number) => H - 10 - (t / T_MAX) * (H - 30);

const temps = readings(true);
const points = temps.map((t, m) => `${x(m).toFixed(1)},${y(t).toFixed(1)}`).join(" ");
const limit = formatTemp(SHIPMENT.limit).replace(".0", "");

const STATS = [
  { label: "Within limit", value: `${OUTCOME.minutesInRange} of ${TRIP_MINUTES} min` },
  { label: "Peak", value: formatTemp(OUTCOME.peak) },
  { label: "Above limit", value: `${OUTCOME.minutesAbove} min` },
];

export default function ProductPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 sm:px-8">
        <div>
          <p className="font-display text-lg text-ink">Lot {SHIPMENT.id}</p>
          <p className="text-small text-ink/70">Example trip · {SHIPMENT.cargo} · 2 hours</p>
        </div>
        <SimulatedBadge />
      </div>

      <div className="px-6 py-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-eyebrow font-semibold uppercase text-ink/70">Temperature history</p>
          <p className="text-xs text-alert">Example limit {limit}</p>
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-3 h-auto w-full"
          role="img"
          aria-label={`Temperature over the 2-hour trip. It stays near 2°C, rises after the power loss at 1 hour, is above the ${limit} example limit for ${OUTCOME.minutesAbove} minutes with a peak of ${formatTemp(OUTCOME.peak)}, then comes back down.`}
        >
          {OUTCOME.firstAbove !== null && OUTCOME.backInRange !== null && (
            <rect
              x={x(OUTCOME.firstAbove)}
              y={10}
              width={x(OUTCOME.backInRange) - x(OUTCOME.firstAbove)}
              height={H - 20}
              fill="var(--alert-mark)"
              opacity={0.08}
            />
          )}
          <line x1={PAD_L} y1={y(SHIPMENT.limit)} x2={W - PAD_R} y2={y(SHIPMENT.limit)} stroke="var(--alert-mark)" strokeWidth={1} strokeDasharray="4 4" opacity={0.6} />
          <polyline points={points} fill="none" stroke="var(--ink)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={x(OUTCOME.peakAt)} cy={y(OUTCOME.peak)} r={4.5} fill="var(--alert-mark)" />
        </svg>
        <p className="mt-2 text-small text-ink/70">
          Reefer power lost at {clock(SHIPMENT.powerLostAt)} for{" "}
          {SHIPMENT.powerRestoredAt - SHIPMENT.powerLostAt} min. Back within the limit at{" "}
          {clock(OUTCOME.backInRange ?? 0)}.
        </p>

        <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-6">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="text-xs text-ink/70">{stat.label}</dt>
              <dd className="mt-1.5 font-display text-base leading-tight text-ink sm:text-title">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <ReportOutcomes className="mt-6" />
      </div>

      <p className="border-t border-line bg-paper-deep px-6 py-3 text-center text-small text-ink/70 sm:px-8">
        Simulated data. The same example shipment as the demo below.
      </p>
    </div>
  );
}
