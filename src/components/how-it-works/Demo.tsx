"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import SimulatedBadge from "@/components/ui/SimulatedBadge";
import ReportOutcomes from "@/components/ReportOutcomes";
import FaqAccordion from "@/components/how-it-works/FaqAccordion";
import ShipmentChart, { EVENTS } from "@/components/how-it-works/ShipmentChart";
import {
  faqHints,
  intro,
  monitor,
  nav,
  proof,
  sensor,
  steps,
  warning,
} from "@/lib/content/howItWorksDemo";
import { OUTCOME, SHIPMENT, TRIP_MINUTES, clock, formatTemp } from "@/lib/demoShipment";

/**
 * The guided demo: one simulated shipment, S2-DEMO, in four steps. Each step
 * has one action, and the next step opens only once it is done, so the
 * screen never shows a result the visitor hasn't caused yet.
 */

const PLAY_MS = 6000;
const LIMIT = formatTemp(SHIPMENT.limit).replace(".0", "");
const W = OUTCOME.warning;
const LEAD = W && OUTCOME.firstAbove !== null ? OUTCOME.firstAbove - W.at : 0;

const primaryBtn =
  "group inline-flex items-center gap-2.5 rounded-xl bg-teal-deep px-6 py-3.5 text-body font-medium text-paper transition-[background-color,transform] duration-200 ease-out hover:bg-ink active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";
const quietBtn =
  "inline-flex items-center rounded-xl border border-line px-6 py-3.5 text-body text-ink/75 transition-colors duration-200 hover:border-ink/40 hover:text-ink";

export default function HowItWorksDemo() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [scanned, setScanned] = useState(false);
  const [fault, setFault] = useState(false);
  const [shown, setShown] = useState(SHIPMENT.powerLostAt - 1);
  const [pos, setPos] = useState(SHIPMENT.powerLostAt - 1);
  const [playing, setPlaying] = useState(false);
  const [acked, setAcked] = useState(false);
  const [tamperOpen, setTamperOpen] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const raf = useRef<number | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);

  // Keyboard and screen-reader users land on the new step's heading.
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: false });
  }, [step]);

  useEffect(() => () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
  }, []);

  function goTo(n: number) {
    moved.current = true;
    setDirection(n >= step ? 1 : -1);
    setStep(n);
    if (n === 3 && W) setPos(W.at);
    if (n === 2 && fault) setPos(TRIP_MINUTES);
    setAnnouncement(nav.stepOf(n, steps.length, steps[n - 1].label));
  }

  function stopPlaying() {
    if (raf.current !== null) cancelAnimationFrame(raf.current);
    raf.current = null;
    setPlaying(false);
  }

  function restart() {
    stopPlaying();
    setScanned(false);
    setFault(false);
    setShown(SHIPMENT.powerLostAt - 1);
    setPos(SHIPMENT.powerLostAt - 1);
    setAcked(false);
    setTamperOpen(false);
    goTo(1);
  }

  function breakIt() {
    setFault(true);
    setAnnouncement(`${monitor.breakCta}. ${EVENTS[0].text} at ${clock(EVENTS[0].at)}.`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // On a phone the chart sits below the button; bring it into view.
    chartRef.current?.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    if (reduce) {
      finishPlaying();
      return;
    }
    setPlaying(true);
    const from = SHIPMENT.powerLostAt - 1;
    let start: number | null = null;
    let told = 1; // EVENTS[0] is already announced
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / PLAY_MS);
      const m = Math.round(from + (TRIP_MINUTES - from) * t);
      setShown(m);
      setPos(m);
      while (told < EVENTS.length && EVENTS[told].at <= m) {
        setAnnouncement(`${EVENTS[told].text} at ${clock(EVENTS[told].at)}.`);
        told++;
      }
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else finishPlaying();
    };
    raf.current = requestAnimationFrame(tick);
  }

  function finishPlaying() {
    stopPlaying();
    setShown(TRIP_MINUTES);
    setPos(TRIP_MINUTES);
    setAnnouncement(
      `Trip finished. Above the ${LIMIT} example limit for ${OUTCOME.minutesAbove} minutes. Peak ${formatTemp(OUTCOME.peak)}.`,
    );
  }

  // Dragging during playback stops it and shows the whole trip.
  function inspect(m: number) {
    if (playing) {
      stopPlaying();
      setShown(TRIP_MINUTES);
    }
    setPos(m);
  }

  const done = [scanned, fault && !playing && shown >= TRIP_MINUTES, true];
  const showChart = step === 2 || step === 3;
  const current = steps[step - 1];

  return (
    <section id="demo" className="scroll-mt-20 border-t border-line bg-paper">
      <Container className="section-spacious">
        <div className="max-w-2xl">
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-h2 text-ink">{intro.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/70">{intro.body}</p>
        </div>

        {/* Where you are */}
        <div className="mt-10 sm:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-body font-medium text-ink">
              {nav.stepOf(step, steps.length, current.label)}
            </p>
            <SimulatedBadge />
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s.key}
                className={`h-1 rounded-full transition-colors duration-300 ${i < step ? "bg-teal" : "bg-line"}`}
              />
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        {/* Step content */}
        <div
          key={step}
          className="animate-step-in mt-10 grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14"
          style={{ "--step-enter-x": direction > 0 ? "12px" : "-12px" } as CSSProperties}
        >
          {step === 1 && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {sensor.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/70">{sensor.body}</p>
                <button
                  type="button"
                  onClick={() => setTipOpen((v) => !v)}
                  aria-expanded={tipOpen}
                  className="mt-7 inline-flex items-center gap-2.5 rounded-lg border border-line px-5 py-3 text-body font-medium text-teal-deep transition-colors hover:border-teal"
                >
                  {sensor.whoseSensor.toggle}
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${tipOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="mt-4 rounded-lg border-l-[3px] border-teal bg-paper-deep px-6 py-5 text-body text-ink/80">
                      {sensor.whoseSensor.body}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-paper-deep p-6 sm:p-8">
                <dl className="text-body">
                  {[
                    [sensor.fields.sensor, scanned ? SHIPMENT.sensor : sensor.waiting],
                    [sensor.fields.shipment, SHIPMENT.id],
                    [sensor.fields.cargo, SHIPMENT.cargo],
                    [sensor.fields.limit, LIMIT],
                    [sensor.fields.interval, sensor.intervalValue],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3 last:border-b-0">
                      <dt className="text-ink/70">{label}</dt>
                      <dd className={`font-medium ${value === sensor.waiting ? "text-ink/70" : "text-ink"}`}>{value}</dd>
                    </div>
                  ))}
                </dl>
                {!scanned ? (
                  <button
                    type="button"
                    onClick={() => {
                      setScanned(true);
                      setAnnouncement(sensor.scanned(SHIPMENT.sensor, SHIPMENT.id));
                    }}
                    className="mt-6 w-full rounded-xl bg-teal-deep px-6 py-4 text-body-lg font-semibold text-paper transition-[background-color,transform] duration-200 ease-out hover:bg-ink active:scale-[0.98]"
                  >
                    {sensor.scanCta}
                  </button>
                ) : (
                  <p className="animate-pop-in mt-6 flex items-center gap-3.5 rounded-xl border border-teal/40 bg-teal/[0.08] px-5 py-4 text-body-lg font-medium text-ink">
                    <svg width="24" height="24" viewBox="0 0 26 26" fill="none" aria-hidden="true" className="shrink-0">
                      <circle cx="13" cy="13" r="13" fill="var(--teal)" />
                      <path d="M7.5 13.5l3.8 3.8L18.5 9" stroke="var(--paper)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {sensor.scanned(SHIPMENT.sensor, SHIPMENT.id)}
                  </p>
                )}
              </div>
            </>
          )}

          {step === 2 && (
            <div className="md:col-span-2 md:max-w-2xl">
              <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                {monitor.headline}
              </h3>
              <p className="mt-4 text-body-lg text-ink/70">{monitor.body}</p>
              {!fault ? (
                <button
                  type="button"
                  onClick={breakIt}
                  className="mt-7 inline-flex items-center gap-3 rounded-xl bg-wheat px-6 py-4 text-body-lg font-semibold text-ink transition-[filter,transform] duration-200 ease-out hover:brightness-95 active:scale-[0.98]"
                >
                  <svg width="20" height="20" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                    <path d="M12.4 1.5 3 12.2h6L8.6 20.5 18 9.8h-6z" fill="currentColor" />
                  </svg>
                  {monitor.breakCta}
                </button>
              ) : (
                <p className="mt-7 text-body text-ink/70">{playing ? monitor.playing : monitor.replay}</p>
              )}
            </div>
          )}

          {step === 3 && W && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {warning.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/70">{warning.body}</p>
                <p className="mt-6 text-eyebrow font-semibold uppercase text-ink/70">{warning.whyLabel}</p>
                <ul className="mt-3 flex flex-col gap-2 text-body text-ink/80">
                  <li className="flex gap-3"><span aria-hidden="true" className="text-teal-deep">•</span>{warning.whySlope(`${W.slope.toFixed(2)}°C`)}</li>
                  <li className="flex gap-3"><span aria-hidden="true" className="text-teal-deep">•</span>{warning.whyTemp(formatTemp(W.temp))}</li>
                  <li className="flex gap-3"><span aria-hidden="true" className="text-teal-deep">•</span>{warning.whyCross(Math.round(W.minutesToLimit), LEAD)}</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-paper-deep p-6 sm:p-8">
                <div className="animate-pop-in rounded-2xl border border-wheat bg-paper px-5 py-5 shadow-sm">
                  <p className="flex items-center gap-2.5 font-display text-title text-ink">
                    <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-wheat-deep" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                      <path d="M10 3 17.5 16.5h-15z" strokeLinejoin="round" />
                      <path d="M10 8.5v3.5" strokeLinecap="round" />
                      <circle cx="10" cy="14.2" r="0.6" fill="currentColor" />
                    </svg>
                    {warning.alertTitle(SHIPMENT.id)}
                  </p>
                  <p className="mt-2 text-body text-ink/80">{warning.alertBody(LIMIT, Math.round(W.minutesToLimit))}</p>
                  <p className="mt-2 text-small text-ink/70">{warning.sentAt(clock(W.at))}</p>
                  {!acked ? (
                    <button
                      type="button"
                      onClick={() => {
                        setAcked(true);
                        setAnnouncement(warning.acked);
                      }}
                      className="mt-4 w-full rounded-xl bg-ink px-5 py-3.5 text-body font-semibold text-paper transition-[background-color,transform] duration-200 ease-out hover:bg-ink-soft active:scale-[0.98]"
                    >
                      {warning.ack}
                    </button>
                  ) : (
                    <p className="animate-fade-in mt-4 rounded-xl bg-teal/[0.08] px-4 py-3 text-small text-teal-deep">
                      {warning.acked}
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div>
                <h3 ref={headingRef} tabIndex={-1} className="font-display text-h3 text-ink outline-none">
                  {proof.headline}
                </h3>
                <p className="mt-4 text-body-lg text-ink/70">{proof.body}</p>
                <button
                  type="button"
                  onClick={() => setTamperOpen((v) => !v)}
                  aria-expanded={tamperOpen}
                  className="mt-7 inline-flex items-center rounded-lg border border-line px-5 py-3 text-body font-medium text-teal-deep transition-colors hover:border-teal"
                >
                  {proof.tamperToggle}
                </button>
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${tamperOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="mt-4 rounded-lg border-l-[3px] border-teal bg-paper-deep px-6 py-5 text-body text-ink/80">
                      {proof.tamperBody}
                    </p>
                  </div>
                </div>
              </div>

              <div className="animate-pop-in rounded-2xl border border-line bg-paper p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-xl text-ink">{proof.reportTitle}</p>
                    <p className="mt-0.5 text-small text-ink/70">
                      {SHIPMENT.id} · {SHIPMENT.cargo}
                    </p>
                  </div>
                  <SimulatedBadge />
                </div>
                <ReportOutcomes className="mt-5" />
                <dl className="mt-4">
                  {[
                    [proof.fields.peak, formatTemp(OUTCOME.peak)],
                    [proof.fields.above, `${OUTCOME.minutesAbove} min`],
                    [proof.fields.within, `${OUTCOME.minutesInRange} of ${TRIP_MINUTES} min`],
                    [proof.fields.warned, proof.warnedValue(LEAD)],
                    [proof.fields.gaps, proof.noGaps],
                  ].map(([label, value]) => (
                    <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-line py-3 text-body">
                      <dt className="text-ink/70">{label}</dt>
                      <dd className="font-medium tabular-nums text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </>
          )}
        </div>

        {showChart && (
          <div ref={chartRef} className="mt-10 scroll-mb-6">
            <ShipmentChart fault={fault} shown={shown} pos={pos} onPosChange={inspect} />
          </div>
        )}

        {/* The early warning is the point of step 2, so say it next to the
            button that opens it. */}
        {step === 2 && done[1] && LEAD > 0 && (
          <p className="animate-fade-in mt-10 border-l-[3px] border-wheat pl-4 text-body-lg font-medium text-ink">
            {nav.handoff(LEAD)}
          </p>
        )}

        {/* Back, next, restart */}
        <div className={`${step === 2 && done[1] && LEAD > 0 ? "mt-5" : "mt-10"} flex flex-wrap items-center gap-4`}>
          {step > 1 && (
            <button type="button" onClick={() => goTo(step - 1)} className={quietBtn}>
              {nav.back}
            </button>
          )}
          {step < 4 && done[step - 1] && (
            <button type="button" onClick={() => goTo(step + 1)} className={primaryBtn}>
              {nav.next[step - 1]}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
            </button>
          )}
          {step === 4 && <Button href="/contact">{nav.pilot}</Button>}
          {step > 1 && (
            <button type="button" onClick={restart} className={`${quietBtn} sm:ml-auto`}>
              {nav.restart}
            </button>
          )}
        </div>

        <FaqAccordion hint={faqHints[step - 1]} />
      </Container>
    </section>
  );
}
