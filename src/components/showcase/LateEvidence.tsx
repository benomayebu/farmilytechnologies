"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import Enlarge from "@/components/showcase/Enlarge";
import { DesignNote, PhoneShot } from "@/components/showcase/Screens";
import { lateEvidence as t, pictures } from "@/lib/content/showcase";
import { formatTemp } from "@/lib/demoShipment";
import { SEALED, SEA_BASS as S, SEA_BASS_RESULT as R, formatTime, measured, type Reading } from "@/lib/designShipments";

// Chart geometry (viewBox units). Every point is a reading of SIM-1042.
const W = 640;
const H = 270;
const BOX = { left: 44, right: 8, top: 36, bottom: 34 };
const T_MAX = 11;
const x = (m: number) => BOX.left + ((m - S.loaded) / (S.delivered - S.loaded)) * (W - BOX.left - BOX.right);
const y = (c: number) => H - BOX.bottom - (c / T_MAX) * (H - BOX.top - BOX.bottom);
const line = (r: readonly Reading[]) => r.map((p) => `${x(p.at).toFixed(1)},${y(p.temp).toFixed(1)}`).join(" ");

const trip = S.air.filter((r) => r.at <= S.delivered);
const lateOnTrip = trip.filter((r) => r.late);
const firstLate = trip.findIndex((r) => r.late);
const lastLate = firstLate + lateOnTrip.length - 1;
const before = trip.slice(0, firstLate);
const after = trip.slice(lastLate + 1);
// The late stretch, joined to the sealed readings on both sides.
const joined = trip.slice(firstLate - 1, lastLate + 2);

const gaps = (r: readonly Reading[]) => {
  const spans = measured(r, S.delivered);
  const out: { from: number; to: number }[] = [];
  let at: number = S.loaded;
  for (const s of spans) {
    if (s.from > at) out.push({ from: at, to: s.from });
    at = s.to;
  }
  if (at < S.delivered) out.push({ from: at, to: S.delivered });
  return out;
};
const middleGap = gaps(SEALED).find((g) => g.from > S.loaded && g.to < S.delivered)!;
const edgeGaps = gaps(S.air);

const rows = [
  { label: t.rows.finding, sealed: t.none, later: t.one },
  { label: t.rows.peak, sealed: formatTemp(R.sealed.peak), later: formatTemp(R.later.peak) },
  { label: t.rows.longest, sealed: t.noTime, later: t.minutes(R.later.minutesAbove) },
  { label: t.rows.coverage, sealed: `${R.sealed.coverage}%`, later: `${R.later.coverage}%` },
];

export default function LateEvidence() {
  const [later, setLater] = useState(false);
  const limit = formatTemp(S.limit).replace(".0", "");
  const fade = "transition-opacity duration-300 ease-out motion-reduce:transition-none";
  const result = later ? R.later : R.sealed;
  const chartLabel =
    `Cargo air temperature for simulated lot ${S.id}, ${later ? t.later.toLowerCase() : t.sealed.toLowerCase()}. ` +
    `Highest ${formatTemp(result.peak)} against a ${limit} example limit. ` +
    (later
      ? `The later readings show ${R.later.minutesAbove} minutes above the limit, from ${formatTime(R.later.above!.from)} to ${formatTime(R.later.above!.to)}.`
      : `There are no readings between ${formatTime(before[before.length - 1].at)} and ${formatTime(after[0].at)}.`);

  return (
    <section id="late-evidence" aria-labelledby="late-heading" className="scroll-mt-32 border-t border-line bg-paper">
      <Container className="section-standard">
        <Reveal className="max-w-3xl">
          <p className="text-eyebrow font-semibold uppercase text-teal-deep">{t.lot}</p>
          <h2 id="late-heading" className="mt-4 font-display text-h2 text-ink">{t.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/75">{t.body}</p>
          <p className="mt-3 text-body font-medium text-ink">{t.separate}</p>
        </Reveal>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0">
            <div role="group" aria-label={t.toggleLabel} className="flex flex-wrap gap-2">
              {[false, true].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  aria-pressed={later === v}
                  onClick={() => setLater(v)}
                  className={`min-h-11 rounded-full px-5 py-2.5 text-body font-medium transition-colors duration-150 ${
                    later === v ? "bg-teal-deep text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink/40"
                  }`}
                >
                  {v ? t.later : t.sealed}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-white p-4 ring-1 ring-line sm:p-6">
              <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={chartLabel} className="h-auto w-full overflow-visible">
                <defs>
                  <pattern id="late-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="8" height="8" fill="var(--paper)" />
                    <line x1="0" y1="0" x2="0" y2="8" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="2" />
                  </pattern>
                </defs>
                {[0, 2, 4, 6, 8, 10].map((c) => (
                  <g key={c}>
                    <line x1={BOX.left} x2={W - BOX.right} y1={y(c)} y2={y(c)} stroke="var(--ink)" strokeOpacity={c ? 0.08 : 0.25} />
                    <text x={BOX.left - 8} y={y(c) + 5} textAnchor="end" className={`fill-ink/75 text-[24px] sm:text-[13px] ${c % 4 ? "max-sm:hidden" : ""}`}>{c}°</text>
                  </g>
                ))}
                {edgeGaps.map((g) => (
                  <rect key={g.from} x={x(g.from)} width={x(g.to) - x(g.from)} y={BOX.top} height={H - BOX.top - BOX.bottom} fill="url(#late-hatch)" opacity="0.6" />
                ))}
                <g className={fade} opacity={later ? 0 : 1}>
                  <rect x={x(middleGap.from)} width={x(middleGap.to) - x(middleGap.from)} y={BOX.top} height={H - BOX.top - BOX.bottom} fill="url(#late-hatch)" opacity="0.6" />
                  <text x={(x(middleGap.from) + x(middleGap.to)) / 2} y={BOX.top - 8} textAnchor="middle" className="fill-ink text-[24px] font-semibold sm:text-[13px]">{t.chart.unknown}</text>
                </g>
                <line x1={BOX.left} x2={W - BOX.right} y1={y(S.limit)} y2={y(S.limit)} stroke="var(--wheat-deep)" strokeDasharray="5 4" />
                <text x={BOX.left + 6} y={y(S.limit) - 7} className="fill-wheat-deep text-[24px] font-medium sm:text-[13px]">{t.chart.limit(limit)}</text>
                {[before, after].map((part) => (
                  <polyline key={part[0].at} points={line(part)} fill="none" stroke="var(--teal-deep)" strokeWidth="2.5" strokeLinejoin="round" />
                ))}
                {[...before, ...after].map((r) => <circle key={r.at} cx={x(r.at)} cy={y(r.temp)} r="3" fill="var(--teal-deep)" />)}
                <g className={fade} opacity={later ? 1 : 0}>
                  <polyline points={line(joined)} fill="none" stroke="var(--alert)" strokeWidth="2.5" strokeLinejoin="round" />
                  {lateOnTrip.map((r) => <circle key={r.at} cx={x(r.at)} cy={y(r.temp)} r="3.5" fill="white" stroke="var(--alert)" strokeWidth="2" />)}
                  <text x={(x(lateOnTrip[0].at) + x(lateOnTrip[lateOnTrip.length - 1].at)) / 2} y={y(R.later.peak) - 12} textAnchor="middle" className="fill-alert text-[24px] font-semibold sm:text-[13px]">
                    {t.chart.late}, {formatTemp(R.later.peak)}
                  </text>
                </g>
                <text x={BOX.left} y={H - 6} className="fill-ink/75 text-[24px] sm:text-[13px]">{t.chart.loaded} {formatTime(S.loaded)}</text>
                <text x={W - BOX.right} y={H - 6} textAnchor="end" className="fill-ink/75 text-[24px] sm:text-[13px]">{t.chart.delivered} {formatTime(S.delivered)}</text>
              </svg>
              <p aria-live="polite" className="mt-4 min-h-[4.5rem] text-body text-ink/80 sm:min-h-12">
                {later ? t.laterNote(R.lateCount) : t.sealedNote}
              </p>
            </div>

            <table className="mt-6 w-full border-collapse text-left text-body">
              <thead>
                <tr className="align-bottom text-small">
                  <th scope="col" className="w-[30%] py-3 pr-3 font-medium text-ink/75">{t.measure}</th>
                  <th scope="col" className={`w-[35%] px-3 py-3 font-semibold ${later ? "text-ink/75" : "text-teal-deep"}`}>{t.sealed}</th>
                  <th scope="col" className={`w-[35%] px-3 py-3 font-semibold ${later ? "text-teal-deep" : "text-ink/75"}`}>{t.later}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label} className="border-t border-line align-top">
                    <th scope="row" className="py-3 pr-3 text-small font-medium text-ink/75 sm:text-body">{r.label}</th>
                    <td className={`px-3 py-3 tabular-nums text-ink transition-colors duration-200 ${later ? "" : "bg-teal-deep/[0.07] font-semibold"}`}>{r.sealed}</td>
                    <td className={`px-3 py-3 tabular-nums text-ink transition-colors duration-200 ${later ? "bg-teal-deep/[0.07] font-semibold" : ""}`}>{r.later}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-small text-ink/75">{t.status}</p>
            <Enlarge
              picture={pictures.lateCompare}
              className="mt-1 inline-flex min-h-11 items-center text-body font-medium text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep"
            >
              {t.compare}
            </Enlarge>
          </div>

          <Reveal variant="materialize">
            <figure className="rounded-[2rem] bg-[#e3f3ec] px-6 py-10">
              <PhoneShot picture={pictures.latePhone} />
              <figcaption className="mt-6 text-center text-small text-ink/75">
                {t.phoneCaption}
                <DesignNote />
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
