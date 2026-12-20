"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import SimulatedBadge from "@/components/ui/SimulatedBadge";
import ReportOutcomes from "@/components/ReportOutcomes";
import ShipmentChart, { EVENTS } from "@/components/how-it-works/ShipmentChart";
import {
  intro,
  loading,
  nav,
  receiving,
  steps,
  transport,
  warning,
} from "@/lib/content/howItWorksDemo";
import { OUTCOME, SHIPMENT, TRIP_MINUTES, clock, formatTemp, readings } from "@/lib/demoShipment";

/**
 * The guided demo: one simulated shipment, S2-DEMO, in four steps. Each step
 * waits for the visitor; nothing plays on its own and nothing is sent.
 *
 * /solution#demo starts at loading. /solution#buyer-report opens the
 * complete example at the buyer's review, and says so. Replay clears every
 * local state: the link, the playback, "seen", the question and any open
 * disclosure.
 */

const PLAY_MS = 1500;
const LIMIT = formatTemp(SHIPMENT.limit).replace(".0", "");
const W = OUTCOME.warning;
const LEAD = W && OUTCOME.firstAbove !== null ? OUTCOME.firstAbove - W.at : 0;
const TEMPS = readings(true);
const START = SHIPMENT.powerLostAt - 1;

const primaryBtn =
  "group inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-teal-deep px-6 py-3 text-body font-semibold text-paper transition-[background-color,transform] duration-150 ease-out hover:bg-ink active:scale-[0.98]";
const quietBtn =
  "inline-flex min-h-11 items-center rounded-xl border border-ink/20 px-5 py-3 text-body font-medium text-ink transition-colors duration-150 hover:border-ink/50";
const disclosure =
  "group mt-6 rounded-xl border border-line bg-white [&_summary::-webkit-details-marker]:hidden";
const summaryCls =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-body font-medium text-teal-deep";

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 transition-transform duration-150 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tick() {
  return (
    <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="13" cy="13" r="13" fill="var(--teal-deep)" />
      <path d="M7.5 13.5l3.8 3.8L18.5 9" stroke="var(--paper)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Row({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3">
      <dt className="text-ink/75">{label}</dt>
      <dd className={`font-semibold tabular-nums ${muted ? "text-ink/75" : "text-ink"}`}>{value}</dd>
    </div>
  );
}

/** The loader's note: lot, sensor, where it was placed, and the missing probe. */
function DispatchNote({ linked }: { linked: boolean }) {
  return (
    <dl className="text-body">
      <Row label={loading.fields.lot} value={SHIPMENT.id} />
      <Row label={loading.fields.sensor} value={linked ? SHIPMENT.sensor : loading.notLinked} muted={!linked} />
      {linked && (
        <div className="animate-fade-in my-3 flex items-center gap-3 rounded-xl bg-teal-deep/[0.08] px-4 py-3">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-teal-deep" />
          <dt className="sr-only">{loading.fields.placement}</dt>
          <dd className="font-medium text-teal-deep">{loading.placementValue}</dd>
        </div>
      )}
      <Row label={loading.fields.probe} value={loading.probeValue} />
    </dl>
  );
}

/** A pallet with the sensor in the air beside it, not in the food. */
function Placement({ linked }: { linked: boolean }) {
  return (
    <figure className="mt-6">
      <svg viewBox="0 0 240 120" className="h-auto w-full max-w-xs" aria-hidden="true">
        <rect x={20} y={104} width={130} height={8} rx={1} fill="var(--ink)" fillOpacity={0.35} />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={22 + c * 43} y={20 + r * 28} width={40} height={25} rx={2} fill="var(--paper-deep)" stroke="var(--ink)" strokeOpacity={0.3} />
          )),
        )}
        <line x1={178} y1={8} x2={178} y2={44} stroke="var(--ink)" strokeOpacity={0.3} strokeDasharray="3 3" />
        <rect
          x={166}
          y={44}
          width={24}
          height={30}
          rx={5}
          fill={linked ? "var(--teal-deep)" : "white"}
          stroke="var(--teal-deep)"
          strokeWidth={2}
          className="transition-[fill] duration-150"
        />
        <circle cx={178} cy={66} r={2.5} fill={linked ? "white" : "var(--teal-deep)"} />
      </svg>
      <figcaption className="mt-2 text-small text-ink/75">{loading.illustration}</figcaption>
    </figure>
  );
}

export default function HowItWorksDemo() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [linked, setLinked] = useState(false);
  const [fault, setFault] = useState(false);
  const [shown, setShown] = useState(START);
  const [pos, setPos] = useState(START);
  const [playing, setPlaying] = useState(false);
  const [acked, setAcked] = useState(false);
  const [asked, setAsked] = useState(false);
  const [review, setReview] = useState(false);
  const [run, setRun] = useState(0);
  const [announcement, setAnnouncement] = useState("");

  const titleRef = useRef<HTMLHeadingElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const raf = useRef<number | null>(null);

  const stopPlaying = useCallback(() => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
    setPlaying(false);
  }, []);

  const showFullTrip = useCallback(() => {
    stopPlaying();
    setFault(true);
    setShown(TRIP_MINUTES);
    setPos(TRIP_MINUTES);
    setAnnouncement(
      `Trip finished. The air was above the ${LIMIT} example limit for ${OUTCOME.minutesAbove} minutes. Peak ${formatTemp(OUTCOME.peak)}.`,
    );
  }, [stopPlaying]);

  // Arriving from "Try the demo" or "See the buyer report": land on the
  // demo's title, and open the complete example for the buyer report.
  useEffect(() => {
    function onHash() {
      const hash = window.location.hash;
      if (hash !== "#demo" && hash !== "#buyer-report") return;
      if (hash === "#buyer-report") {
        stopPlaying();
        setLinked(true);
        setFault(true);
        setShown(TRIP_MINUTES);
        setPos(TRIP_MINUTES);
        setReview(true);
        setDirection(1);
        setStep(4);
      }
      titleRef.current?.focus({ preventScroll: true });
      // If the browser didn't scroll there (the hash was already set),
      // bring the anchor into view below the sticky header.
      const top = titleRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 64 || top > window.innerHeight * 0.6) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      }
    }
    // Next's Link changes the hash without a hashchange event, so also
    // catch same-page clicks to these two anchors (the header's demo link).
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && (url.hash === "#demo" || url.hash === "#buyer-report")) {
        window.setTimeout(onHash, 50);
      }
    }
    onHash();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [stopPlaying]);

  // After an explicit step change, focus the new step's heading.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [step, run]);

  useEffect(() => () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
  }, []);

  // Link, power loss, "seen" and the question each replace the button that
  // was pressed. If that leaves focus nowhere, put it on the step heading
  // so keyboard users keep their place. The page doesn't scroll.
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (document.activeElement === document.body) {
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [linked, fault, playing, acked, asked]);

  function goTo(n: number) {
    if (playing) showFullTrip();
    moved.current = true;
    setDirection(n >= step ? 1 : -1);
    setStep(n);
    if (n === 3 && W) setPos(W.at);
    if (n === 2 && fault) setPos(TRIP_MINUTES);
    setAnnouncement(nav.stepOf(n, steps.length, steps[n - 1].label));
  }

  function replay() {
    stopPlaying();
    setLinked(false);
    setFault(false);
    setShown(START);
    setPos(START);
    setAcked(false);
    setAsked(false);
    setReview(false);
    setRun((r) => r + 1);
    if (window.location.hash === "#buyer-report") {
      history.replaceState(null, "", "#demo");
    }
    goTo(1);
  }

  function powerLoss() {
    setFault(true);
    setAnnouncement(`${transport.cta}. ${EVENTS[0].text} at ${clock(EVENTS[0].at)}.`);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showFullTrip();
      return;
    }
    setPlaying(true);
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / PLAY_MS);
      const m = Math.round(START + (TRIP_MINUTES - START) * t);
      setShown(m);
      setPos(m);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else showFullTrip();
    };
    raf.current = requestAnimationFrame(tick);
  }

  // Dragging during playback stops it and shows the whole trip.
  function inspect(m: number) {
    if (playing) showFullTrip();
    setPos(m);
  }

  const tripDone = fault && !playing && shown >= TRIP_MINUTES;
  const canNext = [linked, tripDone, true];
  const current = steps[step - 1];

  return (
    <section id="demo" aria-labelledby="demo-heading" className="relative scroll-mt-24 border-t border-line bg-paper">
      <span id="buyer-report" aria-hidden="true" className="absolute top-0 scroll-mt-24" />
      <Container className="section-spacious">
        <div className="max-w-2xl">
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <h2 id="demo-heading" ref={titleRef} tabIndex={-1} className="mt-4 font-display text-h2 text-ink outline-none">
            {intro.headline}
          </h2>
          <p className="mt-4 text-body-lg text-ink/75">{intro.body}</p>
        </div>

        {/* Where you are */}
        <div className="mt-10 sm:mt-12">
          <div className="grid max-w-xs grid-cols-4 gap-2" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s.key}
                className={`h-1 rounded-full transition-colors duration-200 ${i < step ? "bg-teal-deep" : "bg-line"}`}
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-eyebrow font-semibold uppercase text-teal-deep">
              {nav.stepOf(step, steps.length, current.label)}
            </p>
            <SimulatedBadge />
          </div>
          {review && (
            <p className="mt-4 rounded-xl bg-review-bg px-4 py-3 text-small font-medium text-wheat-deep">
              {intro.reviewNote}
            </p>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        {/* Step content */}
        <div
          key={`${step}-${run}`}
          className="animate-step-in mt-8 grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14"
          style={{ "--step-enter-x": direction > 0 ? "8px" : "-8px" } as CSSProperties}
        >
          {step === 1 && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {loading.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/75">{loading.body}</p>
                <Placement linked={linked} />
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <p className="font-display text-title text-ink">{loading.noteTitle}</p>
                <div className="mt-3">
                  <DispatchNote linked={linked} />
                </div>
                {!linked ? (
                  <button
                    type="button"
                    onClick={() => {
                      setLinked(true);
                      setAnnouncement(loading.linked(SHIPMENT.sensor, SHIPMENT.id));
                    }}
                    className={`${primaryBtn} mt-6 w-full justify-center`}
                  >
                    {loading.cta}
                  </button>
                ) : (
                  <p className="animate-fade-in mt-6 flex items-center gap-3 text-body font-medium text-ink">
                    <Tick />
                    {loading.linked(SHIPMENT.sensor, SHIPMENT.id)}
                  </p>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {transport.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/75">{transport.body}</p>
                {!fault ? (
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button type="button" onClick={powerLoss} className={primaryBtn}>
                      {transport.cta}
                    </button>
                    <button type="button" onClick={showFullTrip} className={quietBtn}>
                      {transport.skip}
                    </button>
                  </div>
                ) : playing ? (
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <p className="text-body text-ink/75">{transport.playing}</p>
                    <button type="button" onClick={showFullTrip} className={quietBtn}>
                      {transport.skip}
                    </button>
                  </div>
                ) : (
                  <p className="mt-7 text-body text-ink/75">{transport.inspect}</p>
                )}
              </div>
              {tripDone && (
                <dl className="animate-fade-in grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-line bg-white p-5">
                    <dt className="text-small text-ink/75">{transport.peak}</dt>
                    <dd className="mt-1 font-display text-h3 tabular-nums text-alert">{formatTemp(OUTCOME.peak)}</dd>
                  </div>
                  <div className="rounded-2xl bg-alert-bg p-5">
                    <dt className="text-small text-ink/75">{transport.above}</dt>
                    <dd className="mt-1 font-display text-h3 tabular-nums text-alert">
                      {transport.aboveValue(OUTCOME.minutesAbove)}
                    </dd>
                  </div>
                </dl>
              )}
            </>
          )}

          {step === 3 && W && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {warning.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/75">{warning.body(LEAD, LIMIT)}</p>
                <details className={disclosure}>
                  <summary className={summaryCls}>
                    {warning.estimateToggle}
                    <Chevron />
                  </summary>
                  <ul className="flex flex-col gap-2 px-5 pb-5 text-body text-ink/80">
                    {warning
                      .estimate(`${W.slope.toFixed(2)}°C`, `${W.temp.toFixed(2)}°C`, W.minutesToLimit.toFixed(1), LEAD)
                      .map((line) => (
                        <li key={line} className="flex gap-3">
                          <span aria-hidden="true" className="text-teal-deep">•</span>
                          {line}
                        </li>
                      ))}
                  </ul>
                </details>
              </div>

              <div className="rounded-2xl border-l-4 border-wheat bg-white p-6 shadow-sm sm:p-7">
                <p className="flex items-center gap-2.5 font-display text-title text-ink">
                  <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-wheat-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                    <path d="M10 3 17.5 16.5h-15z" strokeLinejoin="round" />
                    <path d="M10 8.5v3.5" strokeLinecap="round" />
                    <circle cx="10" cy="14.2" r="0.6" fill="currentColor" />
                  </svg>
                  {warning.alertTitle}
                </p>
                <p className="mt-2 text-body text-ink/80">{warning.alertBody}</p>
                <dl className="mt-4 text-body">
                  <Row label={warning.timeline.warning(W.at)} value={`${W.temp.toFixed(2)}°C`} />
                  {OUTCOME.firstAbove !== null && (
                    <Row label={warning.timeline.above(OUTCOME.firstAbove)} value={formatTemp(TEMPS[OUTCOME.firstAbove])} />
                  )}
                  {OUTCOME.backInRange !== null && (
                    <Row label={warning.timeline.back(OUTCOME.backInRange)} value={formatTemp(TEMPS[OUTCOME.backInRange])} />
                  )}
                </dl>
                {!acked ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAcked(true);
                      setAnnouncement(warning.acked);
                    }}
                    className={`${quietBtn} mt-5 w-full justify-center`}
                  >
                    {warning.ack}
                  </button>
                ) : (
                  <p className="animate-fade-in mt-5 flex items-center gap-3 text-body font-medium text-ink">
                    <Tick />
                    {warning.acked}
                  </p>
                )}
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {receiving.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/75">{receiving.body}</p>
                <details className={disclosure}>
                  <summary className={summaryCls}>
                    {receiving.noteToggle}
                    <Chevron />
                  </summary>
                  <div className="px-5 pb-4">
                    <DispatchNote linked />
                  </div>
                </details>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <p className="font-display text-title text-ink">{receiving.reviewTitle}</p>
                  <SimulatedBadge />
                </div>
                <dl className="mt-3 text-body">
                  <Row label={receiving.fields.lot} value={`${SHIPMENT.id} · ${SHIPMENT.cargo}`} />
                  <Row label={receiving.fields.measured} value={receiving.measuredValue} />
                  <Row label={receiving.fields.source} value={receiving.sourceValue(SHIPMENT.sensor)} />
                  <Row label={receiving.fields.peak} value={formatTemp(OUTCOME.peak)} />
                </dl>
                <ReportOutcomes className="mt-4" />
                {!asked ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAsked(true);
                      setAnnouncement(`${receiving.question(SHIPMENT.id)} ${receiving.previewOnly}`);
                    }}
                    className={`${quietBtn} mt-5 w-full justify-center`}
                  >
                    {receiving.askCta}
                  </button>
                ) : (
                  <div className="animate-fade-in mt-5 rounded-xl bg-teal-deep/[0.08] px-4 py-4">
                    <p className="text-small font-semibold text-teal-deep">{receiving.questionTitle}</p>
                    <p className="mt-1 text-body text-ink">&ldquo;{receiving.question(SHIPMENT.id)}&rdquo;</p>
                    <p className="mt-2 text-small text-ink/75">{receiving.previewOnly}</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {(step === 2 || step === 3) && (
          <div className="mt-10">
            <ShipmentChart fault={fault} shown={shown} pos={pos} onPosChange={inspect} />
          </div>
        )}

        {/* Back, next, replay */}
        <div className="mt-10 flex flex-wrap items-center gap-4">
          {step > 1 && (
            <button type="button" onClick={() => goTo(step - 1)} className={quietBtn}>
              {nav.back}
            </button>
          )}
          {step < 4 && canNext[step - 1] && (
            <button type="button" onClick={() => goTo(step + 1)} className={primaryBtn}>
              {nav.next[step - 1]}
              <span aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5">→</span>
            </button>
          )}
          {step === 4 && (
            <>
              <button type="button" onClick={replay} className={primaryBtn}>
                {nav.replay}
              </button>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center text-body font-medium text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep"
              >
                {nav.feedback}
              </Link>
            </>
          )}
          {step > 1 && step < 4 && (
            <button type="button" onClick={replay} className={`${quietBtn} sm:ml-auto`}>
              {nav.replay}
            </button>
          )}
        </div>
      </Container>
    </section>
  );
}
