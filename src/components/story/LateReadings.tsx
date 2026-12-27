"use client";

import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";
import LateChart from "@/components/showcase/LateChart";
import { Choice, Simulated, panel, textLink } from "@/components/story/ui";
import { late as t } from "@/lib/content/story";
import { formatTemp } from "@/lib/demoShipment";
import { SEA_BASS as S, SEA_BASS_RESULT as R } from "@/lib/designShipments";

/** SIM-1042 before and after its late readings. The two results swap in place;
 *  neither turns into the other, because the original never changes. */
export default function LateReadings() {
  const [view, setView] = useState<"original" | "updated">("original");
  const limit = formatTemp(S.limit).replace(".0", "");
  const versions = [
    { key: "original", name: t.original, note: t.sealed, pct: R.sealed.coverage, text: t.none },
    { key: "updated", name: t.updated, note: t.unsealed, pct: R.later.coverage, text: t.found(R.later.minutesAbove, limit, formatTemp(R.later.peak)) },
  ];
  return (
    <section aria-labelledby="late-readings-heading" className="border-t border-line bg-paper-deep">
      <Container className="grid items-start gap-10 section-standard lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div>
          <p className="text-small font-semibold text-teal-deep">{t.shipment(S.id)}</p>
          <h2 id="late-readings-heading" className="mt-3 font-display text-h2 text-ink">{t.headline}</h2>
          <p className="mt-5 max-w-md text-body-lg text-ink/80">{t.body}</p>
          <div className="mt-6">
            <Choice label={t.toggle} value={view} onChange={setView} options={[{ value: "original", label: t.original }, { value: "updated", label: t.updated }]} />
          </div>
          <p className="mt-6 max-w-md text-body text-ink/80">{t.keep}</p>
          <Link href={t.link.href} className={`${textLink} mt-1`}>{t.link.label}</Link>
        </div>
        <div className={`${panel} min-w-0 p-5 sm:p-8`}>
          <div aria-live="polite" className="sm:min-h-44">
            {versions.map((v) => (
              <div key={v.key} className={`version ${v.key === view ? "" : "hidden"}`}>
                <h3 className="text-body font-semibold text-ink">{v.name} <span className="font-normal text-ink/75 max-sm:block"><span className="max-sm:hidden">· </span>{v.note}</span></h3>
                <p className="mt-2 font-display text-h3 tabular-nums text-ink">{t.covered(`${v.pct}%`)}</p>
                <p className="mt-2 text-body text-ink/80">{v.text}</p>
              </div>
            ))}
            <p className="mt-1 text-body text-ink/80">{t.product}</p>
          </div>
          <div className="mt-6"><LateChart later={view === "updated"} /></div>
          <Simulated className="mt-4" />
        </div>
      </Container>
    </section>
  );
}
