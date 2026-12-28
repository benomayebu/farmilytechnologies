"use client";

import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import { ChartShot, DesignNote, PhoneShot } from "@/components/showcase/Screens";
import { STEPS, stepFromHash, steps } from "@/lib/content/showcase";
import { how } from "@/lib/content/story";
import { STORY } from "@/lib/features";
import { nextTab } from "@/lib/demoState";

/**
 * SIM-1060 in seven steps, one at a time. Tabs follow the W3C pattern. Every
 * step is in the page's HTML and hidden, so its picture loads only when
 * chosen, and all seven show when JavaScript is off (see layout.tsx).
 */
export default function Steps() {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Links such as /solution#step-4 open that step.
  useEffect(() => {
    const sync = () => {
      const i = stepFromHash(window.location.hash);
      if (i === null) return;
      setActive(i);
      section.current?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const last = STEPS.length - 1;
  const pager = "min-h-11 rounded-xl px-5 text-body font-medium ring-1 ring-line transition-colors duration-150 hover:ring-ink/40 aria-disabled:cursor-default aria-disabled:text-ink/60 aria-disabled:hover:ring-line";

  return (
    <section ref={section} id="steps" aria-labelledby="steps-heading" className="scroll-mt-32 border-t border-line bg-paper-deep">
      <Container className="section-standard">
        <div className="max-w-2xl">
          <p className="text-eyebrow font-semibold uppercase text-teal-deep">{steps.lot}</p>
          <h2 id="steps-heading" className="mt-4 font-display text-h2 text-ink">{steps.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/75">{STORY ? how.steps : steps.sub}</p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
          <div role="tablist" aria-label={steps.listLabel} className="step-tabs grid grid-cols-7 gap-1 self-start max-[389px]:-mx-[1.125rem] max-[389px]:gap-0 lg:sticky lg:top-40 lg:grid-cols-1">
            {STEPS.map((s, i) => (
              <button
                key={s.short}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`step-${i + 1}`}
                aria-selected={i === active}
                aria-controls={`step-panel-${i + 1}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  // The list is a row on small screens and a column on wide ones.
                  const key = e.key === "ArrowDown" ? "ArrowRight" : e.key === "ArrowUp" ? "ArrowLeft" : e.key;
                  const n = nextTab(key, i, STEPS.length);
                  if (n === null) return;
                  e.preventDefault();
                  setActive(n);
                  tabs.current[n]?.focus();
                }}
                className={`flex min-h-11 scroll-mt-60 items-center justify-center gap-3 rounded-xl text-body font-medium transition-colors duration-150 md:max-lg:flex-col md:max-lg:gap-0 md:max-lg:py-2 lg:justify-start lg:px-4 lg:py-2.5 ${
                  i === active ? "bg-teal-deep text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink/40"
                }`}
              >
                <span className="tabular-nums">{i + 1}</span>
                <span className="max-md:sr-only md:max-lg:text-small">{s.short}</span>
              </button>
            ))}
          </div>

          <div className="min-w-0">
            {STORY && <Progress active={active} />}
            {STEPS.map((s, i) => (
              <div
                key={s.short}
                role="tabpanel"
                id={`step-panel-${i + 1}`}
                aria-labelledby={`step-${i + 1}`}
                className={`step-panel animate-fade-in ${i === active ? "" : "hidden"}`}
              >
                <div className={`grid gap-8 ${s.chart ? "" : "md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-12"}`}>
                  <div className={s.chart ? "max-w-2xl" : ""}>
                    <p className="text-small text-ink/75">{steps.count(i + 1, STEPS.length)}</p>
                    <h3 className="mt-1 font-display text-h3 text-ink">{s.title}</h3>
                    <p className="mt-3 text-body-lg text-ink/80">{s.body}</p>
                    {s.points && (
                      <dl className="mt-5">
                        {s.points.map((p) => (
                          <div key={p.term} className="grid gap-x-4 border-t border-line py-2.5 text-body sm:grid-cols-[9rem_minmax(0,1fr)]">
                            <dt className="font-semibold text-ink">{p.term}</dt>
                            <dd className="text-ink/75">{p.text}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <p className="mt-5 text-small text-ink/75">
                      <span className="font-semibold text-ink">{steps.statusLabel}: </span>
                      {s.status}
                    </p>
                  </div>
                  <figure>
                    {s.chart ? (
                      <>
                        <div className="hidden md:block"><ChartShot picture={s.chart} /></div>
                        <div className="md:hidden"><PhoneShot picture={s.phone} /></div>
                      </>
                    ) : (
                      <PhoneShot picture={s.phone} />
                    )}
                    <figcaption className={`mt-4 text-ink/75 ${s.chart ? "max-md:text-center md:mt-1" : "text-center"}`}>
                      <DesignNote />
                    </figcaption>
                  </figure>
                </div>
              </div>
            ))}

            <div className="step-pager mt-8 flex items-center justify-between gap-3 border-t border-line pt-6">
              {/* aria-disabled, not disabled, so the keyboard keeps its place. */}
              <button type="button" className={pager} aria-disabled={active === 0} onClick={() => setActive((a) => Math.max(0, a - 1))}>
                {steps.previous}
              </button>
              <p aria-live="polite" className="text-small text-ink/75 max-sm:sr-only">
                {steps.count(active + 1, STEPS.length)}: {STEPS[active].title}
              </p>
              <button type="button" className={pager} aria-disabled={active === last} onClick={() => setActive((a) => Math.min(last, a + 1))}>
                {steps.next}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Loading, transport, arrival: which part of the delivery this step is in. */
function Progress({ active }: { active: number }) {
  return (
    <ol className="step-tabs mb-8 flex gap-2">
      {how.groups.map((g, i) => {
        const from = i ? how.groups[i - 1].to : 0;
        const size = g.to - from;
        const done = Math.min(1, Math.max(0, (active + 1 - from) / size));
        const here = active >= from && active < g.to;
        return (
          <li key={g.label} style={{ flexGrow: size, flexBasis: 0 }} aria-current={here ? "step" : undefined}>
            <span className={`text-small ${here ? "font-semibold text-ink" : "text-ink/75"}`}>{g.label}</span>
            <span aria-hidden="true" className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-ink/15">
              <span style={{ transform: `scaleX(${done})` }} className="block h-full origin-left bg-teal-deep transition-transform duration-200 ease-out motion-reduce:transition-none" />
            </span>
          </li>
        );
      })}
    </ol>
  );
}
