import { Simulated, panel } from "@/components/story/ui";
import { report as t } from "@/lib/content/story";
import { formatTemp } from "@/lib/demoShipment";
import { KINGFISH as K, KINGFISH_COVERAGE as C, KINGFISH_PEAKS, KINGFISH_RESULT as R, formatTime } from "@/lib/designShipments";

const pct = (m: number) => `${(m / C.total) * 100}%`;

/** The figures of the SIM-1060 report as real text, so nobody has to read them
 *  off a screenshot. */
export default function ReportCard({ as: Heading = "h3" }: { as?: "h2" | "h3" }) {
  const unknown = C.total - C.minutes;
  const above = R.above!;
  const f = t.figures;
  const figures = [
    { label: f.air, value: formatTemp(R.peak), note: t.at(formatTime(KINGFISH_PEAKS.air.at)) },
    { label: f.above, value: t.minutes(R.minutesAbove), note: t.span(formatTime(above.from), formatTime(above.to)) },
    { label: f.probe, value: formatTemp(R.probePeak), note: t.at(formatTime(KINGFISH_PEAKS.probe.at)) },
    { label: f.measured, value: `${R.coverage}%`, note: t.covered(C.minutes, C.total) },
  ];
  const key = [
    { label: t.legend.ok, className: "keep-colour bg-teal-deep" },
    { label: t.legend.above, className: "keep-colour bg-wheat-deep" },
    { label: t.legend.unknown, className: "hatch ring-1 ring-inset ring-ink/40" },
  ];
  return (
    <div className={`${panel} p-5 sm:p-8`}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <Heading className="font-display text-title text-ink">{K.cargo}</Heading>
        <Simulated />
      </div>
      <p className="text-small text-ink/75">{K.id} · {K.route}</p>
      <p className="text-small text-ink/75">Loaded {formatTime(K.loaded)}, delivered {formatTime(K.delivered)}. {K.timeZone}. Version {K.reportVersion}.</p>
      <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line">
        {figures.map((x) => (
          <div key={x.label} className="flex flex-col justify-between bg-white p-4">
            <dt className="text-small text-ink/75">{x.label}</dt>
            <dd className="mt-1 font-display text-title tabular-nums text-ink">{x.value}<span className="block font-body text-small font-normal tracking-normal text-ink/75">{x.note}</span></dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-small font-semibold text-ink">{t.bar}</p>
      <div role="img" aria-label={t.barLabel(C.minutes, C.total, unknown, formatTime(above.from), formatTime(above.to))} className="keep-colour relative mt-2 h-8 overflow-hidden rounded-md bg-teal-deep">
        <span style={{ left: pct(above.from - K.loaded), width: pct(R.minutesAbove) }} className="absolute inset-y-0 border-x-2 border-white bg-wheat-deep" />
        {C.unknown.map((g) => (
          <span key={g.from} style={{ left: pct(g.from - K.loaded), width: pct(g.to - g.from) }} className="hatch absolute inset-y-0 bg-white" />
        ))}
      </div>
      <div aria-hidden="true" className="relative mt-1.5 h-5 text-small tabular-nums text-ink/75">
        <span className="absolute left-0">{formatTime(K.loaded)}</span>
        <span style={{ left: pct(above.from + R.minutesAbove / 2 - K.loaded) }} className="absolute -translate-x-1/2 whitespace-nowrap font-semibold text-wheat-deep">
          {formatTime(above.from)} to {formatTime(above.to)}
        </span>
        <span className="absolute right-0">{formatTime(K.delivered)}</span>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-small text-ink/80">
        {key.map((k) => (
          <li key={k.label} className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-3 w-3 rounded-sm ${k.className}`} />
            {k.label}
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-line pt-4 text-body font-semibold text-ink">{t.unknown(unknown)}</p>
      <p className="mt-1 text-small text-ink/75">{t.coverage}</p>
    </div>
  );
}
