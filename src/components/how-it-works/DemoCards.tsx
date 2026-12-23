import type { ReactNode } from "react";
import { cards } from "@/lib/content/howItWorksDemo";
import { CLEAN_OUTCOME, COVERAGE, OUTCOME, SHIPMENT, formatTemp } from "@/lib/demoShipment";
import type { Connection } from "@/lib/demoState";

/**
 * The record cards the demo shows for each view of S2-DEMO: the loading
 * record, the trip timeline and the buyer's review. The home page previews
 * the same cards, so the two can't disagree. Every figure comes from
 * src/lib/demoShipment.ts. No hooks, so they render on the server too.
 */

export const LIMIT = formatTemp(SHIPMENT.limit).replace(".0", "");

export function Card({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white p-5 text-ink shadow-sm ring-1 ring-line sm:p-8 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-eyebrow font-semibold uppercase text-teal-deep">{cards.lot(SHIPMENT.cargo, SHIPMENT.id)}</p>
        <span className="rounded-md bg-teal-deep/[0.08] px-2 py-0.5 text-xs font-semibold text-teal-deep">{cards.simulated}</span>
      </div>
      <p className="mt-4 font-display text-h3 text-ink">{title}</p>
      {children}
    </div>
  );
}

export function Rows({ rows }: { rows: { label: string; value: string; muted?: boolean }[] }) {
  return (
    <dl className="mt-5 text-body">
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-t border-line py-3.5">
          <dt className="text-ink/75">{r.label}</dt>
          <dd className={`font-medium tabular-nums ${r.muted ? "text-ink/75" : "text-ink"}`}>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type Tone = "caution" | "ok" | "neutral";

const TONE: Record<Tone, string> = {
  caution: "bg-review-bg text-wheat-deep",
  ok: "bg-teal-deep/[0.08] text-teal-deep",
  neutral: "bg-paper-deep text-ink",
};

function Symbol({ tone }: { tone: Tone }) {
  if (tone === "ok")
    return (
      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" />
        <path d="M6.8 10.2 9 12.4l4.2-4.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (tone === "neutral")
    return (
      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" />
        <path d="M10 6v4l2.5 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6v5" strokeLinecap="round" />
      <circle cx="10" cy="13.8" r="0.7" fill="currentColor" />
    </svg>
  );
}

/** A short status in words and a symbol, so colour is never the only cue. */
export function Callout({ tone, title, body }: { tone: Tone; title: string; body?: string }) {
  return (
    <div className={`mt-5 flex gap-3 rounded-xl px-4 py-3.5 ${TONE[tone]}`}>
      <Symbol tone={tone} />
      <div>
        <p className="text-body font-semibold">{title}</p>
        {body && <p className="mt-0.5 text-small text-ink">{body}</p>}
      </div>
    </div>
  );
}

export function LoadingRecordCard({ linked, connection }: { linked: boolean; connection: Connection }) {
  const offlineBranch = connection !== "online";
  const rows = [
    { label: cards.rows.sensor, value: linked ? SHIPMENT.sensor : cards.notLinked, muted: !linked },
    ...(linked ? [{ label: cards.rows.location, value: cards.placement }] : []),
    ...(offlineBranch ? [{ label: cards.rows.connection, value: cards.connection[connection] }] : []),
  ];
  return (
    <Card title={cards.loadingTitle}>
      <Rows rows={rows} />
      {connection === "offline" && <Callout tone="caution" {...cards.saved} />}
      {connection === "sending" && <Callout tone="neutral" {...cards.sending} />}
      {connection === "sent" && <Callout tone="ok" {...cards.sent} />}
    </Card>
  );
}

export function TimelineCard({ normal = false }: { normal?: boolean }) {
  const t = cards.timeline;
  const rows =
    normal || !OUTCOME.warning
      ? []
      : [
          { at: SHIPMENT.powerLostAt, text: t.power, event: true },
          { at: OUTCOME.warning.at, text: t.warning },
          ...(OUTCOME.firstAbove !== null ? [{ at: OUTCOME.firstAbove, text: t.above(LIMIT) }] : []),
          { at: OUTCOME.peakAt, text: t.peak(formatTemp(OUTCOME.peak)) },
          ...(OUTCOME.backInRange !== null ? [{ at: OUTCOME.backInRange, text: t.back }] : []),
        ];
  return (
    <Card title={cards.timelineTitle}>
      {normal ? (
        <Callout tone="ok" title={t.normal(LIMIT)} />
      ) : (
        <ol className="mt-5 text-body">
          {rows.map((r) => (
            <li key={r.at + r.text} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 border-t border-line py-3.5">
              <span className="font-semibold tabular-nums text-ink">{t.minutes(r.at)}</span>
              <span className={"event" in r ? "text-ink/75" : "text-ink"}>{r.text}</span>
            </li>
          ))}
        </ol>
      )}
      <p className="mt-3 text-small text-ink/75">{t.note}</p>
    </Card>
  );
}

export function BuyerCard({ normal = false }: { normal?: boolean }) {
  const o = normal ? CLEAN_OUTCOME : OUTCOME;
  return (
    <Card title={normal ? cards.withinLimit : cards.onHold}>
      <Rows
        rows={[
          { label: cards.rows.batch, value: `${SHIPMENT.id} · ${SHIPMENT.cargo}` },
          { label: cards.rows.placement, value: cards.placement },
          { label: cards.rows.limit, value: LIMIT },
          { label: cards.rows.above(LIMIT), value: `${o.minutesAbove} minutes` },
          { label: cards.rows.peak, value: formatTemp(o.peak) },
        ]}
      />
      <Callout tone="caution" title={cards.unknown} body={normal ? cards.airOnly : cards.askCheck} />
    </Card>
  );
}

/**
 * What the buyer's report rests on: the journey, how often the sensor read,
 * what it measured, how much of the trip has readings and what is still
 * missing. Coverage comes from the readings, so a gap would show here.
 */
export function EvidenceCard() {
  const e = cards.evidence;
  const c = COVERAGE;
  return (
    <section aria-labelledby="evidence-heading" className="mt-6 rounded-2xl bg-white p-6 text-ink ring-1 ring-line sm:p-8">
      <h4 id="evidence-heading" className="font-display text-title text-ink">
        {e.title}
      </h4>
      <Rows
        rows={[
          { label: e.journey, value: e.journeyValue(c.minutes) },
          { label: e.frequency, value: e.frequencyValue },
          { label: e.source, value: e.sourceValue(SHIPMENT.sensor) },
          { label: cards.rows.placement, value: cards.placement },
          { label: e.coverage, value: e.coverageValue(c.covered, c.minutes) },
          ...c.gaps.map((g) => ({ label: `${g.from}–${g.to} min`, value: e.gap(g.to - g.from) })),
          { label: e.receiving, value: e.receivingValue, muted: true },
        ]}
      />
      <Callout tone="neutral" title={e.outstandingTitle} body={e.outstanding} />
    </section>
  );
}
