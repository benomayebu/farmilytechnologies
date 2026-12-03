import type { CSSProperties } from "react";
import { warning } from "@/lib/content/howItWorksDemo";
import { OUTCOME, SHIPMENT, clock, formatTemp } from "@/lib/demoShipment";

/**
 * The early warning from the S2-DEMO trip, drawn as a phone notification.
 * It sits above the sealed report in the home hero: the warning is what the
 * distributor sees in transit, the report is what the buyer gets on
 * delivery. Same copy and numbers as step 3 of the demo.
 */

const W = OUTCOME.warning;
const LIMIT = formatTemp(SHIPMENT.limit).replace(".0", "");
const LEAD = W && OUTCOME.firstAbove !== null ? OUTCOME.firstAbove - W.at : 0;

export default function HeroAlert({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  if (!W) return null;
  return (
    <figure
      className={`rounded-2xl border-l-4 border-wheat bg-paper px-4 py-4 text-ink shadow-2xl shadow-black/40 sm:px-5 ${className}`}
      style={style}
    >
      <div className="flex items-center justify-between gap-3 text-xs text-ink/70">
        <span className="font-semibold uppercase tracking-wide">FARMILY alert</span>
        <span>Simulated</span>
      </div>
      <p className="mt-2 flex items-center gap-2 font-display text-lg leading-tight">
        <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-wheat-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path d="M10 3 17.5 16.5h-15z" strokeLinejoin="round" />
          <path d="M10 8.5v3.5" strokeLinecap="round" />
          <circle cx="10" cy="14.2" r="0.6" fill="currentColor" />
        </svg>
        {warning.alertTitle(SHIPMENT.id)}
      </p>
      <p className="mt-1.5 text-small text-ink/80">
        {warning.alertBody(LIMIT, Math.round(W.minutesToLimit))}
      </p>
      <p className="mt-2 text-xs font-medium text-wheat-deep">
        Sent at {clock(W.at)}, {LEAD} min before the limit was crossed.
      </p>
    </figure>
  );
}
