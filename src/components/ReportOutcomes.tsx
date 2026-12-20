import { heroReport } from "@/lib/content/home";
import { OUTCOME, SHIPMENT, formatTemp } from "@/lib/demoShipment";

/**
 * What a buyer can and can't tell from the record, on separate rows: how
 * long the air beside the pallet was above the limit (measured), and the
 * product temperature (missing). Each has words and an icon; the colour only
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
  const a = heroReport.airOutcome;
  const p = heroReport.productReading;
  const limit = formatTemp(SHIPMENT.limit).replace(".0", "");
  const pad = compact ? "px-3.5 py-2.5" : "px-4 py-3.5";
  const value = compact ? "text-small font-semibold" : "text-body font-semibold";
  const detail = compact ? "text-xs" : "text-small";

  return (
    <dl className={`flex flex-col gap-2 ${className}`}>
      <div className={`flex items-start gap-3 rounded-xl ${breach ? "bg-alert-bg" : "bg-teal-deep/[0.08]"} ${pad}`}>
        {breach ? (
          <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-alert" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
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
          {breach ? (
            <>
              <dt className={`${detail} text-ink/70`}>{a.label(limit)}</dt>
              <dd className={`${value} text-alert`}>{a.value(OUTCOME.minutesAbove)}</dd>
            </>
          ) : (
            <>
              <dt className="sr-only">Air temperature</dt>
              <dd className={`${value} text-teal-deep`}>{a.within}</dd>
            </>
          )}
        </div>
      </div>
      <div className={`flex items-start gap-3 rounded-xl bg-review-bg ${pad}`}>
        <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-wheat-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M7.8 7.8a2.3 2.3 0 1 1 3 2.2c-.5.2-.8.6-.8 1.1v.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10" cy="14.2" r="0.6" fill="currentColor" />
        </svg>
        <div className="min-w-0">
          <dt className={`${detail} text-ink/70`}>{p.label}</dt>
          <dd className={`${value} text-wheat-deep`}>{p.value}</dd>
          {!compact && <dd className={`${detail} text-ink/70`}>{p.detail}</dd>}
        </div>
      </div>
    </dl>
  );
}
