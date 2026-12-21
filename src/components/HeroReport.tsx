import { heroReport } from "@/lib/content/home";
import { OUTCOME, SHIPMENT, TRIP_MINUTES, formatTemp, readings } from "@/lib/demoShipment";

/**
 * The home hero's one card: the buyer's view of the S2-DEMO delivery on
 * hold. It separates what was measured (air beside the pallet, 22 minutes
 * above the example limit) from what is missing (the product temperature).
 * The curve and every number come from src/lib/demoShipment.ts. Real HTML
 * text, labelled as simulated.
 */

// Chart geometry (viewBox units). Temperature axis 0 to 11 °C.
const W = 320;
const H = 90;
const T_MAX = 11;
const x = (m: number) => (m / TRIP_MINUTES) * W;
const y = (t: number) => H - (t / T_MAX) * H;

const temps = readings(true);
const points = temps.map((t, m) => `${x(m).toFixed(1)},${y(t).toFixed(1)}`).join(" ");
const limit = formatTemp(SHIPMENT.limit).replace(".0", "");
const peak = formatTemp(OUTCOME.peak);

const ariaLabel =
  `Example buyer report, simulated data. Lot ${SHIPMENT.id}, ${SHIPMENT.cargo.toLowerCase()}. Delivery on hold. ` +
  `The sensor measured the air beside the pallet. Over the ${TRIP_MINUTES / 60}-hour trip that air was above the ${limit} example limit ` +
  `for ${OUTCOME.minutesAbove} minutes and peaked at ${peak}. The product temperature is unknown.`;

export default function HeroReport({ className = "" }: { className?: string }) {
  const r = heroReport;
  const stats = [
    { label: r.stats.peak, value: peak },
    { label: r.stats.above, value: r.stats.aboveValue(OUTCOME.minutesAbove) },
  ];
  return (
    <figure
      className={`rounded-2xl border border-paper/15 bg-white p-5 text-ink shadow-2xl shadow-black/30 sm:p-6 ${className}`}
      aria-label={ariaLabel}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-eyebrow font-semibold uppercase text-teal-deep">
          {r.lot(SHIPMENT.id, SHIPMENT.cargo)}
        </p>
        <span className="rounded-md bg-teal-deep/[0.08] px-2 py-0.5 text-xs font-semibold text-teal-deep">
          {r.simulatedLabel}
        </span>
      </div>
      <p className="mt-3 font-display text-title font-bold">{r.title}</p>
      <p className="mt-1 text-small text-ink/75">{r.subtitle}</p>

      <div className="mt-4" aria-hidden="true">
        <p className="text-xs text-ink/70">{r.chartLabel}</p>
        <svg viewBox={`0 0 ${W} ${H + 4}`} className="mt-2 h-auto w-full overflow-visible">
          {OUTCOME.firstAbove !== null && OUTCOME.backInRange !== null && (
            <rect
              x={x(OUTCOME.firstAbove)}
              y={0}
              width={x(OUTCOME.backInRange) - x(OUTCOME.firstAbove)}
              height={H}
              fill="var(--alert-bg)"
            />
          )}
          <line x1={0} y1={y(SHIPMENT.limit)} x2={W} y2={y(SHIPMENT.limit)} stroke="var(--alert)" strokeWidth={1} strokeDasharray="4 4" />
          <text x={0} y={y(SHIPMENT.limit) - 5} fontSize={10} fill="var(--alert)">
            {r.limitLabel(limit)}
          </text>
          <polyline points={points} fill="none" stroke="var(--teal-deep)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={x(OUTCOME.peakAt)} cy={y(OUTCOME.peak)} r={3.5} fill="var(--alert)" stroke="white" strokeWidth={1.5} />
          <text x={x(OUTCOME.peakAt) + 7} y={y(OUTCOME.peak) + 3} fontSize={11} fontWeight={700} fill="var(--alert)">
            {peak}
          </text>
          <line x1={0} y1={H} x2={W} y2={H} stroke="var(--ink)" strokeOpacity={0.15} />
        </svg>
        <div className="mt-1 flex justify-between text-xs text-ink/70">
          {r.axis.map((a) => (
            <span key={a}>{a}</span>
          ))}
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="text-small text-ink/75">{stat.label}</dt>
            <dd className="mt-0.5 font-display text-2xl font-semibold tabular-nums sm:text-3xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 rounded-xl bg-review-bg px-4 py-3 text-small font-medium text-wheat-deep">
        {r.missing}
      </p>
    </figure>
  );
}
