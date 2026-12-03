import Reveal from "@/components/Reveal";
import ReportOutcomes from "@/components/ReportOutcomes";
import { journey } from "@/lib/content/home";
import { sensor } from "@/lib/content/howItWorksDemo";
import {
  OUTCOME,
  SHIPMENT,
  TRIP_MINUTES,
  clock,
  formatTemp,
  readings,
} from "@/lib/demoShipment";

/**
 * Four cards, one per step of the S2-DEMO delivery. Each pairs one sentence
 * with one real detail from the demo, so a visitor can follow the journey by
 * scrolling. Every number comes from src/lib/demoShipment.ts.
 */

const LIMIT = formatTemp(SHIPMENT.limit).replace(".0", "");
const W = OUTCOME.warning;
const LEAD = W && OUTCOME.firstAbove !== null ? OUTCOME.firstAbove - W.at : 0;

// Mini chart geometry (viewBox units), temperature axis 0 to 11 °C.
const CW = 300;
const CH = 70;
const cx = (m: number) => (m / TRIP_MINUTES) * CW;
const cy = (t: number) => CH - (t / 11) * CH;
const LINE = readings(true)
  .map((t, m) => `${cx(m).toFixed(1)},${cy(t).toFixed(1)}`)
  .join(" ");

function Detail({ step }: { step: (typeof journey.steps)[number]["key"] }) {
  if (step === "link") {
    return (
      <p className="flex items-start gap-2.5 rounded-xl bg-teal-deep/[0.08] px-4 py-3 text-small font-medium text-teal-deep">
        <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M6.8 10.2 9 12.4l4.2-4.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {sensor.scanned(SHIPMENT.sensor, SHIPMENT.id)}
      </p>
    );
  }
  if (step === "monitor") {
    return (
      <figure className="rounded-xl border border-line px-4 py-3">
        <div className="flex justify-between text-xs text-ink/70">
          <span>Power lost at {clock(SHIPMENT.powerLostAt)}</span>
          <span className="text-alert">Example limit {LIMIT}</span>
        </div>
        <svg
          viewBox={`0 0 ${CW} ${CH}`}
          className="mt-2 h-auto w-full overflow-visible"
          role="img"
          aria-label={`Temperature over the 2-hour trip. Steady near 2°C, then rising after the power loss at ${clock(SHIPMENT.powerLostAt)} to a peak of ${formatTemp(OUTCOME.peak)}.`}
        >
          <line x1={0} y1={cy(SHIPMENT.limit)} x2={CW} y2={cy(SHIPMENT.limit)} stroke="var(--alert)" strokeWidth={1} strokeDasharray="4 4" />
          <line x1={cx(SHIPMENT.powerLostAt)} y1={0} x2={cx(SHIPMENT.powerLostAt)} y2={CH} stroke="var(--ink)" strokeOpacity={0.3} strokeDasharray="2 4" />
          <polyline points={LINE} fill="none" stroke="var(--ink)" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </figure>
    );
  }
  if (step === "warn" && W) {
    return (
      <div className="rounded-xl border-l-4 border-wheat bg-wheat/15 px-4 py-3">
        <p className="text-small font-semibold text-ink">
          Early warning at {clock(W.at)}
        </p>
        <p className="mt-0.5 text-small text-wheat-deep">
          {LEAD} min before the example limit was crossed
        </p>
      </div>
    );
  }
  return <ReportOutcomes compact />;
}

export default function JourneySteps() {
  return (
    <ol className="mt-12 grid gap-5 sm:grid-cols-2">
      {journey.steps.map((step, i) => (
        <li key={step.key}>
          <Reveal
            delay={i * 80}
            className="flex h-full flex-col rounded-2xl border border-line bg-paper p-6 sm:p-7"
          >
            <p className="text-small font-medium text-ink/70">Step {i + 1}</p>
            <h3 className="mt-1 font-display text-title text-ink">{step.title}</h3>
            <p className="mt-2 text-body text-ink/70">{step.body}</p>
            <div className="mt-5 sm:mt-auto sm:pt-5">
              <Detail step={step.key} />
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
