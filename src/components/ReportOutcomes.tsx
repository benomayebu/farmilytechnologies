import { heroReport } from "@/lib/content/home";
import { OUTCOME, SHIPMENT, formatTemp } from "@/lib/demoShipment";

/**
 * The two results of a sealed report, on separate rows so they can't be
 * confused: what happened to the temperature, and whether the record has
 * changed since it was sealed. Each has words and an icon; the colour only
 * backs them up.
 */
export default function ReportOutcomes({
  breach = true,
  compact = false,
  className = "",
}: {
  /** False for the same trip with no power loss. */
  breach?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const t = heroReport.temperatureOutcome;
  const i = heroReport.integrity;
  const limit = formatTemp(SHIPMENT.limit).replace(".0", "");
  const pad = compact ? "px-3.5 py-2.5" : "px-4 py-3.5";
  const value = compact ? "text-small font-semibold" : "text-body font-semibold";
  const detail = compact ? "text-xs" : "text-small";

  return (
    <dl className={`flex flex-col gap-2 ${className}`}>
      <div className={`flex items-start gap-3 rounded-xl ${breach ? "bg-wheat/15" : "bg-teal-deep/[0.08]"} ${pad}`}>
        {breach ? (
          <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-wheat-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <path d="M10 3 17.5 16.5h-15z" strokeLinejoin="round" />
            <path d="M10 8.5v3.5" strokeLinecap="round" />
            <circle cx="10" cy="14.2" r="0.6" fill="currentColor" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            <circle cx="10" cy="10" r="7.5" />
            <path d="M6.8 10.2 9 12.4l4.2-4.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        <div className="min-w-0">
          <dt className={`${detail} text-ink/70`}>{t.label}</dt>
          <dd className={`${value} ${breach ? "text-wheat-deep" : "text-teal-deep"}`}>
            {breach ? t.value : "Stayed within the example limit"}
          </dd>
          {breach && <dd className={`${detail} text-ink/70`}>{t.detail(OUTCOME.minutesAbove, limit)}</dd>}
        </div>
      </div>
      <div className={`flex items-start gap-3 rounded-xl bg-teal-deep/[0.08] ${pad}`}>
        <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <path d="M10 2.5 16 5v4.5C16 13.5 13.5 16.5 10 17.5 6.5 16.5 4 13.5 4 9.5V5z" strokeLinejoin="round" />
          <path d="M7.3 9.7 9.2 11.6 12.8 8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="min-w-0">
          <dt className={`${detail} text-ink/70`}>{i.label}</dt>
          <dd className={`${value} text-teal-deep`}>{i.value}</dd>
          {!compact && <dd className={`${detail} text-ink/70`}>{i.detail}</dd>}
        </div>
      </div>
    </dl>
  );
}
