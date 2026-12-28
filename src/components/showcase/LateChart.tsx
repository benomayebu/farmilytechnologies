import { lateEvidence as t } from "@/lib/content/showcase";
import { formatTemp } from "@/lib/demoShipment";
import { SEALED, SEA_BASS as S, SEA_BASS_RESULT as R, coverage, formatTime, type Reading } from "@/lib/designShipments";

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

const gaps = (r: readonly Reading[]) => coverage(r, S.loaded, S.delivered).unknown;
const middleGap = gaps(SEALED).find((g) => g.from > S.loaded && g.to < S.delivered)!;
const edgeGaps = gaps(S.air);

/** SIM-1042 as it was sealed, or with the readings that came later. */
export default function LateChart({ later }: { later: boolean }) {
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
  );
}
