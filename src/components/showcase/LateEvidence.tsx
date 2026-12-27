"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import LateChart from "@/components/showcase/LateChart";
import Enlarge from "@/components/showcase/Enlarge";
import { DesignNote, PhoneShot } from "@/components/showcase/Screens";
import { lateEvidence as t, pictures } from "@/lib/content/showcase";
import { how } from "@/lib/content/story";
import { STORY } from "@/lib/features";
import { formatTemp } from "@/lib/demoShipment";
import { SEA_BASS_RESULT as R } from "@/lib/designShipments";

const rows = [
  { label: t.rows.finding, sealed: t.none, later: t.one },
  { label: t.rows.peak, sealed: formatTemp(R.sealed.peak), later: formatTemp(R.later.peak) },
  { label: t.rows.longest, sealed: t.noTime, later: t.minutes(R.later.minutesAbove) },
  { label: t.rows.coverage, sealed: `${R.sealed.coverage}%`, later: `${R.later.coverage}%` },
];

export default function LateEvidence() {
  const [later, setLater] = useState(false);
  return (
    <section id="late-evidence" aria-labelledby="late-heading" className="scroll-mt-32 border-t border-line bg-paper">
      <Container className="section-standard">
        <Reveal className="max-w-3xl">
          <p className="text-eyebrow font-semibold uppercase text-teal-deep">{t.lot}</p>
          <h2 id="late-heading" className="mt-4 font-display text-h2 text-ink">{t.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/75">{t.body}</p>
          <p className="mt-3 text-body font-medium text-ink">{STORY ? how.late : t.separate}</p>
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
              <LateChart later={later} />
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
