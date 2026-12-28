import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { ChartShot } from "@/components/showcase/Screens";
import ReportCard from "@/components/story/ReportCard";
import { Simulated, textLink } from "@/components/story/ui";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { SAMPLE_REPORT, buyer, pictures } from "@/lib/content/showcase";
import { guide as t, report } from "@/lib/content/story";
import { formatTemp } from "@/lib/demoShipment";
import { KINGFISH as K, KINGFISH_COVERAGE as C, KINGFISH_PEAKS as P, KINGFISH_RESULT as R, formatTime } from "@/lib/designShipments";
import { STORY } from "@/lib/features";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({ path: "/buyer-report", ...t.seo });

export default function BuyerReportPage() {
  // Part of the redesign, so it goes away with it.
  if (!STORY) notFound();
  const terms = t.terms({
    air: formatTemp(P.air.temp),
    airAt: formatTime(P.air.at),
    probe: formatTemp(P.probe.temp),
    probeAt: formatTime(P.probe.at),
    above: report.minutes(R.minutesAbove),
    from: formatTime(R.above!.from),
    to: formatTime(R.above!.to),
    limit: formatTemp(K.limit).replace(".0", ""),
    minutes: C.minutes,
    total: C.total,
    unknown: C.total - C.minutes,
    pct: `${R.coverage}%`,
  });
  return (
    <>
      <PageHero eyebrow={t.eyebrow(K.id)} title={t.headline} tone="dark" compact>
        <p>{t.body}</p>
      </PageHero>

      <section aria-labelledby="numbers-heading">
        <Container className="grid items-start gap-12 section-compact lg:grid-cols-2 lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <ReportCard as="h2" />
            <Button href={SAMPLE_REPORT} download className="mt-6">{report.download}</Button>
            <p className="mt-2 text-small text-ink/75">{buyer.fileNote}</p>
          </div>
          <div>
            <h2 id="numbers-heading" className="font-display text-h3 text-ink">{t.numbers}</h2>
            <dl className="mt-5">
              {terms.map((x) => (
                <div key={x.term} className="border-t border-line py-5">
                  <dt className="flex flex-wrap items-baseline justify-between gap-x-4 font-display text-title text-ink">
                    {x.term} <span className="tabular-nums">{x.value}</span>
                  </dt>
                  <dd className="mt-1.5 text-body text-ink/80">{x.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section aria-labelledby="limits-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-compact">
          <h2 id="limits-heading" className="font-display text-h2 text-ink">{t.limitsHeading}</h2>
          <dl className="mt-8 grid gap-x-16 md:grid-cols-2">
            {[...t.limits, { term: t.integrityHeading, text: t.integrity }].map((x) => (
              <div key={x.term} className="border-t border-ink/20 py-5">
                <dt className="text-body-lg font-semibold text-ink">{x.term}</dt>
                <dd className="mt-1 max-w-prose text-body text-ink/80">{x.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="pdf-heading" className="border-t border-line">
        <Container className="grid items-center gap-12 section-compact lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <h2 id="pdf-heading" className="font-display text-h3 text-ink">{t.pdfHeading}</h2>
            <p className="mt-3 text-body text-ink/80">{t.pdf}</p>
            <div className="mt-4 flex flex-wrap gap-x-7">
              <a href={SAMPLE_REPORT} target="_blank" rel="noopener" className={textLink}>
                {t.view}<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={SAMPLE_REPORT} download className={textLink}>{report.download}</a>
            </div>
            <p className="mt-1 text-small text-ink/75">{buyer.fileNote}</p>
            <Button href={t.cta.href} className="mt-8">{t.cta.label}</Button>
          </div>
          <figure className="max-md:hidden">
            <ChartShot picture={pictures.buyerChart} />
            <figcaption><Simulated /></figcaption>
          </figure>
        </Container>
      </section>
    </>
  );
}
