"use client";

import { useState, type CSSProperties, type PointerEvent } from "react";
import Container from "@/components/ui/Container";
import { Choice, Simulated, panel } from "@/components/story/ui";
import { air as t } from "@/lib/content/story";
import { formatTemp } from "@/lib/demoShipment";
import { KINGFISH as K, KINGFISH_COVERAGE, KINGFISH_PEAKS as P, coverage, formatTime, type Reading } from "@/lib/designShipments";

// The plot is drawn in percentages, so the words and dots stay the same size
// on every screen while the lines stretch.
const T_MAX = 10;
const x = (m: number) => ((m - K.loaded) / (K.delivered - K.loaded)) * 100;
const y = (c: number) => (1 - c / T_MAX) * 100;
const line = (r: readonly Reading[]) => r.map((p) => `${x(p.at).toFixed(2)},${y(p.temp).toFixed(2)}`).join(" ");
const pos = (r: Reading): CSSProperties => ({ left: `${x(r.at)}%`, top: `${y(r.temp)}%` });

const airOnly = coverage(K.air, K.loaded, K.delivered);
const count = K.air.length;
const limit = formatTemp(K.limit).replace(".0", "");
const HOURS = [540, 600, 660, 720];

function Trace({ points, color, dashed }: { points: string; color: string; dashed?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <polyline points={points} fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" strokeDasharray={dashed ? "7 5" : undefined} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Dot({ at, className }: { at: Reading; className: string }) {
  return <span aria-hidden="true" style={pos(at)} className={`keep-colour absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${className}`} />;
}

export default function AirOrFish() {
  const [mode, setMode] = useState<"both" | "air">("both");
  // The probe line is there from the start. It only draws itself after
  // someone takes it away and puts it back.
  const [drawn, setDrawn] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);

  const both = mode === "both";
  const airAt = picked === null ? P.air : K.air[picked];
  const probeAt = picked === null ? P.probe : K.probe[picked];
  const cover = both ? KINGFISH_COVERAGE : airOnly;
  const unknown = cover.total - cover.minutes;
  const airPeak = formatTemp(P.air.temp);
  const probePeak = formatTemp(P.probe.temp);

  const pick = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const minute = K.loaded + ((e.clientX - box.left) / box.width) * (K.delivered - K.loaded);
    setPicked(Math.min(count - 1, Math.max(0, Math.round((minute - K.air[0].at) / 5))));
  };

  return (
    <section aria-labelledby="air-or-fish" className="bg-paper">
      <Container className="grid items-center gap-10 section-standard lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <h2 id="air-or-fish" tabIndex={-1} className="scroll-mt-28 font-display text-h2 text-ink outline-none">{t.headline}</h2>
          <p className="mt-5 max-w-md text-body-lg text-ink/80">{t.body(airPeak)}</p>
          <p className="needs-js mt-3 max-w-md text-body text-ink/75">{t.hint}</p>
          <div className="mt-6">
            <Choice
              label={t.toggle}
              value={mode}
              onChange={(v) => {
                setMode(v);
                setDrawn(true);
              }}
              options={[{ value: "both", label: t.both }, { value: "air", label: t.only }]}
            />
          </div>
        </div>

        <div className={`${panel} min-w-0 p-5 shadow-[0_20px_50px_-30px_rgba(9,29,50,0.35)] sm:p-8`}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-display text-title text-ink">{K.cargo}</h3>
            <Simulated />
          </div>
          <p className="text-small text-ink/75">{K.id} · {K.timeZone}</p>

          <dl className="mt-5 grid grid-cols-2 gap-4">
            {[
              { key: "air", name: picked === null ? t.airPeak : t.airNow, r: airAt, on: true, color: "text-wheat-deep", dash: "" },
              { key: "probe", name: picked === null ? t.probePeak : t.probeNow, r: probeAt, on: both, color: "text-teal-deep", dash: "6 4" },
            ].map((v) => (
              <div key={v.key}>
                <dt className="flex items-center gap-2 text-small text-ink/75">
                  <svg aria-hidden="true" viewBox="0 0 24 4" className={`h-1 w-6 shrink-0 ${v.on ? v.color : "text-ink/40"}`}>
                    <path d="M0 2h24" stroke="currentColor" strokeWidth="3" strokeDasharray={v.dash || undefined} />
                  </svg>
                  {v.name}
                </dt>
                <dd className={`mt-1 font-display text-h3 tabular-nums ${v.on ? v.color : "text-ink"}`}>
                  {v.on ? formatTemp(v.r.temp) : t.unknown}
                  <span className="block font-body text-small font-normal tracking-normal text-ink/75">{v.on ? t.at(formatTime(v.r.at)) : t.noProbe}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 grid grid-cols-[2rem_minmax(0,1fr)] gap-x-2 text-[0.8125rem] leading-none text-ink/75 tabular-nums">
            <div aria-hidden="true" className="relative">
              {[0, 2, 4, 6, 8, 10].map((c) => (
                <span key={c} style={{ top: `${y(c)}%` }} className="absolute right-0 -translate-y-1/2">{c}°C</span>
              ))}
            </div>
            <div
              role="img"
              aria-label={t.chart(airPeak, formatTime(P.air.at), both ? probePeak : null)}
              onPointerDown={pick}
              onPointerMove={(e) => (e.pointerType === "mouse" || e.buttons) && pick(e)}
              className="relative h-52 touch-pan-y sm:h-64"
            >
              {[0, 2, 4, 6, 8, 10].map((c) => (
                <span key={c} style={{ top: `${y(c)}%` }} className={`absolute inset-x-0 h-px ${c ? "bg-ink/10" : "bg-ink/35"}`} />
              ))}
              {cover.unknown.map((g) => (
                <span key={g.from} style={{ left: `${x(g.from)}%`, width: `${x(g.to) - x(g.from)}%` }} className="hatch absolute inset-y-0" />
              ))}
              <span style={{ top: `${y(K.limit)}%` }} className="absolute inset-x-0 border-t border-dashed border-ink/55" />
              <span style={{ top: `${y(K.limit)}%` }} className="absolute left-3 -translate-y-[calc(100%+0.375rem)]">{t.limit(limit)}</span>
              <Trace points={line(K.air)} color="var(--wheat-deep)" />
              {both && (
                <div className={`absolute inset-0 overflow-hidden ${drawn ? "trace-in" : ""}`}>
                  <div className="absolute inset-0"><Trace points={line(K.probe)} color="var(--teal-deep)" dashed /></div>
                </div>
              )}
              <span style={{ top: `${y(2.4)}%` }} className="absolute left-3 -translate-y-[calc(100%+0.5rem)] font-semibold text-wheat-deep">{t.airLine}</span>
              {both && <span style={{ top: `${y(1.8)}%` }} className="absolute left-3 translate-y-2 font-semibold text-teal-deep">{t.probeLine}</span>}
              {picked !== null && <span aria-hidden="true" style={{ left: `${x(airAt.at)}%` }} className="absolute inset-y-0 w-px bg-ink/45" />}
              <Dot at={airAt} className="bg-wheat-deep" />
              {both && <Dot at={probeAt} className="bg-teal-deep" />}
            </div>
            <div aria-hidden="true" className="relative col-start-2 mt-2.5 mb-1.5 h-4">
              {HOURS.map((h) => (
                <span key={h} style={{ left: `${x(h)}%` }} className={`absolute ${h === HOURS[0] ? "" : h === 720 ? "-translate-x-full max-sm:hidden" : "-translate-x-1/2"}`}>{formatTime(h)}</span>
              ))}
              <span className="absolute right-0 sm:hidden">{formatTime(K.delivered)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={count - 1}
              step={1}
              value={picked ?? K.air.indexOf(P.air)}
              onChange={(e) => setPicked(Number(e.target.value))}
              aria-label={t.slider}
              aria-valuetext={`${formatTime(airAt.at)}, air ${formatTemp(airAt.temp)}. ${both ? `${formatTime(probeAt.at)}, probe ${formatTemp(probeAt.temp)}` : "Product temperature unknown"}.`}
              className="needs-js col-start-2 h-11 w-full cursor-pointer touch-pan-y accent-teal-deep"
            />
          </div>
          <div className="needs-js flex min-h-11 items-center justify-between gap-4 text-small text-ink/75">
            <span>{t.slider}</span>
            {picked !== null && (
              <button type="button" onClick={() => setPicked(null)} className="min-h-11 font-semibold text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep">
                {t.reset}
              </button>
            )}
          </div>

          <p aria-live="polite" className="mt-2 min-h-[4.8rem] border-t border-line pt-4 text-body font-medium text-ink sm:min-h-16">
            {both ? t.withProbe(probePeak) : t.withoutProbe}
          </p>
          <p className="mt-3 text-small text-ink/75">{t.gaps(unknown)}</p>
          <details className="mt-1">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-body font-semibold text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep">
              {t.table(both ? K.air.length + K.probe.length : K.air.length)}
            </summary>
            <p className="mb-2 text-small text-ink/75">{t.tableMore}</p>
            <div tabIndex={0} role="region" aria-label={t.tableCaption} className="scroll-cue max-h-72 overflow-auto rounded-lg ring-1 ring-line">
              <table className="w-full border-collapse text-left text-small tabular-nums">
                <caption className="sr-only">{t.tableCaption}</caption>
                <thead className="sticky top-0 bg-paper-deep">
                  <tr>
                    {(both ? [t.airNow, t.probeNow] : [t.airNow]).flatMap((s) => [t.tableTime(s), t.tableTemp(s, K.unit)]).map((h) => (
                      <th key={h} scope="col" className="px-2 py-2 align-bottom sm:px-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {K.air.map((r, i) => (
                    <tr key={r.at} className="border-t border-line">
                      <td className="px-2 py-1.5 sm:px-3">{formatTime(r.at)}</td>
                      <td className="px-2 py-1.5 sm:px-3">{r.temp.toFixed(1)}</td>
                      {both && <td className="px-2 py-1.5 sm:px-3">{formatTime(K.probe[i].at)}</td>}
                      {both && <td className="px-2 py-1.5 sm:px-3">{K.probe[i].temp.toFixed(1)}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </Container>
    </section>
  );
}
