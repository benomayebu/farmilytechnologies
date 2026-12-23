"use client";

import { useCallback, useEffect, useReducer, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SimulatedBadge from "@/components/ui/SimulatedBadge";
import ShipmentChart from "@/components/how-it-works/ShipmentChart";
import { BuyerCard, Card, EvidenceCard, LIMIT, LoadingRecordCard, Rows, TimelineCard } from "@/components/how-it-works/DemoCards";
import {
  buyer,
  cards,
  intro,
  loading,
  nav,
  offline,
  roles,
  transport,
  warning,
} from "@/lib/content/howItWorksDemo";
import { viewOf } from "@/lib/journey";
import { OUTCOME, SHIPMENT, TRIP_MINUTES, formatTemp, readings } from "@/lib/demoShipment";
import {
  START,
  demoReducer,
  initialState,
  nextTab,
  parseRole,
  roleOf,
  tripDone,
  withRole,
  type DemoAction,
  type Role,
  type Step,
} from "@/lib/demoState";

/**
 * The walkthrough: one simulated shipment, S2-DEMO, seen by the loading
 * team, the distributor and the buyer. The four chronological steps stay
 * (link, trip, warning, review); the role tabs are other ways into the same
 * shipment. State lives in demoState.ts and only in memory. Nothing is sent.
 *
 * /solution#demo starts at loading. /solution?role=distributor#demo and
 * ?role=buyer open those views; buyer opens the completed incident and says
 * so. #buyer-report still works and means ?role=buyer.
 */

const PLAY_MS = 2400;
const SEND_MS = 900;
const W = OUTCOME.warning;
const LEAD = W && OUTCOME.firstAbove !== null ? OUTCOME.firstAbove - W.at : 0;
const PEAK = formatTemp(OUTCOME.peak);
const ANCHORS = ["#demo", "#buyer-report"];

const primaryBtn =
  "group inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-mint px-6 py-3 text-body font-semibold text-ink transition-[background-color,transform] duration-[140ms] ease-out hover:bg-paper active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";
const quietBtn =
  "inline-flex min-h-11 items-center rounded-xl border border-paper/45 px-5 py-3 text-body font-medium text-paper transition-colors duration-[140ms] hover:border-paper hover:bg-paper/10";
// The same button on a white card.
const cardBtn =
  "inline-flex min-h-11 items-center rounded-xl border border-ink/20 bg-white px-5 py-3 text-body font-medium text-ink transition-colors duration-[140ms] hover:border-ink/50";
const textBtn =
  "inline-flex min-h-11 items-center px-1 text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 hover:decoration-paper";
const disclosure = "group mt-6 max-w-md rounded-xl border border-line bg-white text-ink [&_summary::-webkit-details-marker]:hidden";
const summaryCls =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-body font-medium text-teal-deep";

const reduceMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 transition-transform duration-150 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className={disclosure}>
      <summary className={summaryCls}>
        {title}
        <Chevron />
      </summary>
      <div className="px-5 pb-5 text-body text-ink/80">{children}</div>
    </details>
  );
}

/** Peak and minutes above the limit for the part of the trip drawn so far. */
function soFar(normal: boolean, shown: number) {
  const temps = readings(!normal).slice(0, shown + 1);
  // Each reading stands for the minute after it, as in demoShipment.ts, so
  // the last reading of a finished trip doesn't add a minute.
  const counted = shown >= TRIP_MINUTES ? temps.slice(0, -1) : temps;
  return { peak: Math.max(...temps), minutes: counted.filter((t) => t > SHIPMENT.limit).length };
}

export default function HowItWorksDemo({ onRole }: { onRole?: (role: Role) => void }) {
  const [s, dispatch] = useReducer(demoReducer, initialState);
  const [announcement, setAnnouncement] = useState("");
  const role = roleOf(s.step);
  const normal = s.scenario === "normal";

  const titleRef = useRef<HTMLHeadingElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusHeading = useRef(false);
  const syncUrl = useRef(false);

  /** Do something and, if it matters, say it once to screen readers. */
  const act = useCallback((action: DemoAction, message?: string, moveFocus = false) => {
    focusHeading.current = moveFocus;
    dispatch(action);
    if (message) setAnnouncement(message);
  }, []);

  // Playback: draw the trip over PLAY_MS from wherever it is, so pause and
  // resume carry on. Reduced motion jumps straight to the end.
  useEffect(() => {
    if (s.playback !== "playing") return;
    if (reduceMotion()) {
      dispatch({ type: "fullTrip" });
      return;
    }
    const token = s.token;
    const total = TRIP_MINUTES - START;
    const t0 = performance.now() - ((s.shown - START) / total) * PLAY_MS;
    let raf = 0;
    const tick = (now: number) => {
      const m = START + Math.min(1, (now - t0) / PLAY_MS) * total;
      dispatch({ type: "tick", token, minute: m });
      if (m < TRIP_MINUTES) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // Restart only when playback starts or resumes, not on every frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.playback, s.token]);

  // The simulated send: confirmed only after a pretend reply.
  useEffect(() => {
    if (s.connection !== "sending") return;
    const token = s.token;
    const timer = window.setTimeout(() => {
      dispatch({ type: "sent", token });
      setAnnouncement(`${cards.sent.title}. ${cards.sent.body}`);
    }, SEND_MS);
    return () => window.clearTimeout(timer);
  }, [s.connection, s.token]);

  useEffect(() => {
    onRole?.(role);
  }, [role, onRole]);

  // Keep the address bar in step with the role, without adding history.
  useEffect(() => {
    if (!syncUrl.current) return;
    const next = withRole(window.location.href, role);
    if (next !== window.location.href) history.replaceState(history.state, "", next);
  }, [role]);

  // After Next, Back or Replay, focus the new heading. If a pressed button
  // disappeared and left focus nowhere, do the same so keyboard users keep
  // their place. The page doesn't scroll. Nothing moves on first load, so
  // the first Tab still reaches the skip link and the menu.
  const started = useRef(false);
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      return;
    }
    if (focusHeading.current || document.activeElement === document.body) {
      headingRef.current?.focus({ preventScroll: true });
    }
    focusHeading.current = false;
  }, [s]);

  // Arriving from a link: read ?role= and the hash, land on the title.
  useEffect(() => {
    function apply() {
      const url = new URL(window.location.href);
      const param = url.searchParams.get("role");
      const wanted = url.hash === "#buyer-report" ? "buyer" : param !== null ? parseRole(param) : null;
      if (wanted) {
        syncUrl.current = param !== null;
        dispatch({ type: "direct", role: wanted });
      }
      if (!wanted && !ANCHORS.includes(url.hash)) return;
      titleRef.current?.focus({ preventScroll: true });
      const target = document.getElementById(wanted && wanted !== "loading" ? "demo-views" : "demo");
      const top = target?.getBoundingClientRect().top ?? 0;
      if (top < 120 || top > window.innerHeight * 0.4) {
        target?.scrollIntoView({ block: "start", behavior: reduceMotion() ? "auto" : "smooth" });
      }
    }
    // Same-page links to the demo: Next's Link fires no hashchange, and a
    // new ?role= would reload the page. Handle them here instead.
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !ANCHORS.includes(url.hash)) return;
      e.preventDefault();
      history.pushState(null, "", url.toString());
      apply();
    }
    // Back and forward land on a coherent role.
    function onPop() {
      const url = new URL(window.location.href);
      if (viewOf(url.hash)) return; // Back to the truck views: leave the demo as it is
      const param = url.searchParams.get("role");
      dispatch({ type: "role", role: parseRole(param) });
    }
    apply();
    window.addEventListener("hashchange", apply);
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", apply);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  function goTo(step: Step) {
    syncUrl.current = true;
    act({ type: "goto", step }, undefined, true);
  }

  function chooseRole(r: Role, index: number) {
    syncUrl.current = true;
    focusHeading.current = false;
    dispatch({ type: "role", role: r });
    setAnnouncement(`${roles[index].label} view`);
    tabRefs.current[index]?.focus();
  }

  function replay() {
    act({ type: "reset" }, `${nav.replay}. ${roles[0].label} view.`, true);
    syncUrl.current = false;
    const url = new URL(window.location.href);
    url.searchParams.delete("role");
    if (url.hash === "#buyer-report") url.hash = "#demo";
    history.replaceState(history.state, "", url.toString());
  }

  const roleIndex = roles.findIndex((r) => r.key === role);
  const offlineBranch = s.connection !== "online";
  const done = tripDone(s);
  const stats = soFar(normal, s.shown);
  const whole = soFar(normal, TRIP_MINUTES);
  const tripMessage = normal
    ? `Normal trip shown. The air stayed under the ${LIMIT} example limit.`
    : `Trip finished. The air was above the ${LIMIT} example limit for ${whole.minutes} minutes. Peak ${formatTemp(whole.peak)}.`;

  const stage =
    s.step === 1 ? (offlineBranch ? offline.stage : loading.stage)
    : s.step === 2 ? transport.stage
    : s.step === 3 ? warning.stage
    : buyer.stage;

  const heading = (text: string) => (
    <h3 ref={headingRef} tabIndex={-1} className="mt-3 font-display text-h2 text-paper outline-none">
      {text}
    </h3>
  );
  const body = (text: string) => <p className="mt-4 max-w-md text-body-lg text-paper/85">{text}</p>;

  return (
    <section id="demo" aria-labelledby="demo-heading" className="relative scroll-mt-32 border-t border-paper/15 bg-ink text-paper">
      <span id="buyer-report" aria-hidden="true" className="absolute top-0 scroll-mt-32" />
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-eyebrow font-semibold uppercase text-mint">{intro.eyebrow}</p>
          <SimulatedBadge tone="paper" />
        </div>
        <h2 id="demo-heading" ref={titleRef} tabIndex={-1} className="mt-4 font-display text-h2 text-paper outline-none">
          {intro.headline}
        </h2>
        <p className="mt-4 max-w-2xl text-body-lg text-paper/85">{intro.body}</p>

        <noscript>
          <p className="mt-6 max-w-2xl rounded-xl bg-review-bg px-5 py-4 text-body text-ink">{intro.noscript}</p>
        </noscript>

        {/* The three views. Native buttons; arrow keys move between them. */}
        <div id="demo-views" role="tablist" aria-label={intro.tablistLabel} className="mt-8 flex scroll-mt-36 flex-wrap gap-2">
          {roles.map((r, i) => {
            const selected = i === roleIndex;
            return (
              <button
                key={r.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`demo-tab-${r.key}`}
                aria-selected={selected}
                aria-controls="demo-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => chooseRole(r.key, i)}
                onKeyDown={(e) => {
                  const n = nextTab(e.key, i, roles.length);
                  if (n === null) return;
                  e.preventDefault();
                  chooseRole(roles[n].key, n);
                }}
                className={`min-h-11 rounded-full px-4 py-2.5 text-body font-medium max-sm:text-small sm:px-5 transition-colors duration-[140ms] ${
                  selected ? "bg-mint text-ink" : "text-paper ring-1 ring-paper/45 hover:ring-paper"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
        {/* Said once, when a whole trip is on screen. */}
        <p className="sr-only" aria-live="polite">
          {s.step === 2 && done ? tripMessage : ""}
        </p>

        <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${role}`} className="mt-6 sm:mt-8">
          <div
            key={`${s.step}-${offlineBranch}-${s.token}`}
            className="animate-step-in grid grid-cols-1 items-start gap-x-10 gap-y-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14"
            style={{ "--step-enter-x": "6px" } as CSSProperties}
          >
            {/* On phones the buyer sees the question, then the report, then
                the rest, so this column opens up and its parts are ordered. */}
            <div className={s.step === 4 ? "max-md:contents" : "md:min-h-[22rem]"}>
              <div className="order-1">
                <p className="text-eyebrow font-semibold uppercase text-mint">{stage}</p>
                {s.step === 4 && heading(normal ? buyer.normalHeadline : buyer.headline(PEAK))}
              </div>

              {s.step === 1 && !offlineBranch && (
                <>
                  {heading(loading.headline)}
                  {body(loading.body)}
                  {s.linked && <p className="animate-fade-in mt-3 max-w-md text-body font-medium text-paper">{loading.measures}</p>}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {!s.linked ? (
                      <button
                        type="button"
                        className={primaryBtn}
                        onClick={() => act({ type: "link" }, `${SHIPMENT.sensor} linked to ${SHIPMENT.id}. ${loading.measures}`)}
                      >
                        {loading.link}
                      </button>
                    ) : (
                      <>
                        <button type="button" className={primaryBtn} onClick={() => goTo(2)}>
                          {loading.next}
                          <span aria-hidden="true">→</span>
                        </button>
                        <button
                          type="button"
                          className={quietBtn}
                          onClick={() => act({ type: "goOffline" }, `${offline.label}: offline. ${cards.saved.title}. ${cards.saved.body}`, true)}
                        >
                          {loading.offline}
                        </button>
                      </>
                    )}
                  </div>
                  <Disclosure title={loading.probeToggle}>{loading.probeAnswer}</Disclosure>
                </>
              )}

              {s.step === 1 && offlineBranch && (
                <>
                  {heading(offline.headline)}
                  {body(offline.body)}
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-small font-medium text-ink ring-1 ring-line">
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full ${s.connection === "sent" ? "bg-teal-deep" : "bg-wheat-deep"}`} />
                    {offline.label}: {cards.connection[s.connection]}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {s.connection === "sent" ? (
                      <button type="button" className={primaryBtn} onClick={() => goTo(2)}>
                        {offline.next}
                        <span aria-hidden="true">→</span>
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          className={primaryBtn}
                          disabled={s.connection === "sending"}
                          onClick={() => act({ type: "restore" }, `${cards.sending.title}.`)}
                        >
                          {s.connection === "sending" ? offline.sending : offline.restore}
                        </button>
                        <button type="button" className={textBtn} onClick={() => goTo(2)}>
                          {offline.skip}
                        </button>
                      </>
                    )}
                  </div>
                  <p className="mt-5 max-w-md text-small text-paper/80">{offline.note}</p>
                </>
              )}

              {s.step === 2 && (
                <>
                  {heading(normal ? transport.normalHeadline : done ? transport.doneHeadline(PEAK) : transport.headline)}
                  {body(normal ? transport.normalBody : done ? transport.doneBody(LIMIT, OUTCOME.minutesAbove) : transport.body)}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    {s.playback === "idle" && (
                      <>
                        <button type="button" className={primaryBtn} onClick={() => act({ type: "startIncident" }, `${transport.incident}.`)}>
                          {transport.incident}
                        </button>
                        <button type="button" className={quietBtn} onClick={() => act({ type: "normalTrip" })}>
                          {transport.normal}
                        </button>
                        <button type="button" className={textBtn} onClick={() => act({ type: "fullTrip" })}>
                          {transport.full}
                        </button>
                      </>
                    )}
                    {(s.playback === "playing" || s.playback === "paused") && (
                      <>
                        <button
                          type="button"
                          className={quietBtn}
                          onClick={() => act({ type: s.playback === "playing" ? "pause" : "resume" })}
                        >
                          {s.playback === "playing" ? transport.pause : transport.resume}
                        </button>
                        <button type="button" className={textBtn} onClick={() => act({ type: "fullTrip" })}>
                          {transport.full}
                        </button>
                      </>
                    )}
                    {done && (
                      <>
                        <button type="button" className={primaryBtn} onClick={() => goTo(3)}>
                          {normal ? transport.nextNormal : transport.next}
                          <span aria-hidden="true">→</span>
                        </button>
                        <button
                          type="button"
                          className={quietBtn}
                          onClick={() => act(normal ? { type: "startIncident" } : { type: "normalTrip" })}
                        >
                          {normal ? transport.incident : transport.normal}
                        </button>
                      </>
                    )}
                  </div>
                </>
              )}

              {s.step === 3 && (
                <>
                  {heading(normal ? warning.normalHeadline : warning.headline)}
                  {body(normal ? warning.normalBody : warning.body)}
                  {!normal && <p className="mt-3 max-w-md text-small text-paper/80">{warning.caveat}</p>}
                  {!normal && (
                    <div className="mt-6 max-w-md rounded-xl border-l-4 border-wheat bg-white p-5 ring-1 ring-line">
                      <p className="font-display text-title text-ink">{warning.alertTitle}</p>
                      <p className="mt-1 text-body text-ink/80">{warning.alertBody}</p>
                      {!s.acked ? (
                        <button type="button" className={`${cardBtn} mt-4`} onClick={() => act({ type: "ack" }, warning.acked)}>
                          {warning.ack}
                        </button>
                      ) : (
                        <p className="animate-fade-in mt-4 text-body font-medium text-teal-deep">{warning.acked}</p>
                      )}
                    </div>
                  )}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button type="button" className={primaryBtn} onClick={() => goTo(4)}>
                      {warning.next}
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                  {!normal && W && (
                    <Disclosure title={warning.estimateToggle}>
                      <ul className="flex flex-col gap-2">
                        {warning
                          .estimate(`${W.slope.toFixed(2)}°C`, `${W.temp.toFixed(2)}°C`, W.minutesToLimit.toFixed(1), LEAD)
                          .map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                      </ul>
                    </Disclosure>
                  )}
                </>
              )}

              {s.step === 4 && (
                <div className="order-3">
                  {body(normal ? buyer.normalBody : buyer.body)}
                  <Disclosure title={buyer.question}>{buyer.answer}</Disclosure>
                  {s.completedExample && (
                    <p className="mt-6 max-w-md rounded-xl bg-review-bg px-4 py-3 text-body font-medium text-wheat-deep">
                      {intro.completedNote}
                    </p>
                  )}
                  <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <button type="button" className={primaryBtn} onClick={replay}>
                      {nav.replay}
                    </button>
                    <Link href="/contact" className={textBtn}>
                      {nav.feedback}
                    </Link>
                  </div>
                </div>
              )}

              {s.step > 1 && s.step < 4 && (
                <button type="button" className={`${textBtn} mt-4`} onClick={() => goTo((s.step - 1) as Step)}>
                  {nav.back}
                </button>
              )}
            </div>

            <div className={s.step === 4 ? "order-2" : undefined}>
              {s.step === 1 && <LoadingRecordCard linked={s.linked} connection={s.connection} />}
              {s.step === 2 && (
                <Card title={cards.tripTitle}>
                  <Rows
                    rows={[
                      { label: cards.peakSoFar, value: formatTemp(stats.peak) },
                      { label: cards.aboveSoFar(LIMIT), value: cards.minutes(stats.minutes) },
                    ]}
                  />
                </Card>
              )}
              {s.step === 3 && <TimelineCard normal={normal} />}
              {s.step === 4 && (
                <>
                  <BuyerCard normal={normal} />
                  <EvidenceCard />
                </>
              )}
            </div>
          </div>

          {(s.step === 2 || s.step === 3) && (
            <div className="mt-10">
              <ShipmentChart
                fault={!normal}
                shown={s.shown}
                pos={s.step === 3 && !normal && W && s.pos === TRIP_MINUTES ? W.at : s.pos}
                onPosChange={(m) => dispatch({ type: "inspect", minute: m })}
              />
            </div>
          )}
        </div>

      </Container>
    </section>
  );
}
