import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import SimulatedBadge from "@/components/ui/SimulatedBadge";
import { evidence, intro, next, published, simulator, study } from "@/lib/content/research";
import Status from "@/components/Status";
import { founderStory } from "@/lib/content/about";
import { background, goals } from "@/lib/content/story";
import { STORY } from "@/lib/features";
import { CLEAN_OUTCOME, OUTCOME, SHIPMENT, formatTemp } from "@/lib/demoShipment";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/research",
  title: "Research | FARMILY Technologies",
  description:
    "What FARMILY knows and is testing: the current research question and its status, earlier published work on food traceability, and the simulator behind the demo.",
});

const LIMIT = formatTemp(SHIPMENT.limit).replace(".0", "");
const W = OUTCOME.warning;
const LEAD = W && OUTCOME.firstAbove !== null ? OUTCOME.firstAbove - W.at : 0;

export default function ResearchPage() {
  const trips = [
    { label: simulator.normal, outcome: CLEAN_OUTCOME, alert: false },
    { label: simulator.interrupted, outcome: OUTCOME, alert: true },
  ];
  return (
    <>
      <PageHero
        eyebrow={intro.eyebrow}
        title={intro.headline}
        tone="dark"
        backdrop={{
          image: "/images/backgrounds/research-workbench.webp",
          mobileImage: "/images/backgrounds/research-workbench-mobile.webp",
          mobilePosition: "center",
          bandHeight: "11rem",
        }}
      >
        <p>{intro.body}</p>
        <Button href={intro.cta.href} variant="ghostOnDark" className="mt-7">
          {intro.cta.label}
        </Button>
      </PageHero>

      {/* The current study: question, method, status */}
      <section aria-labelledby="study-heading" className="border-t border-line">
        <Container className="section-compact">
          <Reveal className="max-w-3xl">
            <h2 id="study-heading" className="font-display text-h3 text-ink">
              {study.heading}
            </h2>
            <dl className="mt-6">
              {study.rows.map((row) => (
                <div key={row.label} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[min(12rem,35%)_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-body font-semibold text-ink">{row.label}</dt>
                  <dd className="text-body text-ink/80">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {STORY && <Status />}
      {STORY && <Goals />}

      {/* Measured, worked out, unknown */}
      <section aria-labelledby="evidence-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-compact">
          <Reveal>
            <h2 id="evidence-heading" className="font-display text-h3 text-ink">
              {evidence.heading}
            </h2>
            <p className="mt-3 text-body text-ink/75">{evidence.lead}</p>
            <ol className="mt-8 grid gap-4 md:grid-cols-3 md:gap-0">
              {evidence.columns.map((col, i) => (
                <li key={col.key} className="relative flex md:pr-8">
                  <div
                    className={`w-full rounded-2xl p-6 ring-1 ${
                      col.key === "unknown" ? "bg-review-bg ring-wheat-deep/20" : "bg-white ring-line"
                    }`}
                  >
                    <p
                      className={`text-eyebrow font-semibold uppercase ${
                        col.key === "unknown" ? "text-wheat-deep" : "text-teal-deep"
                      }`}
                    >
                      {col.label}
                    </p>
                    <ul className="mt-4 flex flex-col gap-3 text-body text-ink">
                      {col.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  {i < evidence.columns.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 right-1.5 hidden -translate-y-1/2 text-h3 text-ink/40 md:block"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* Published work */}
      <section id="published" aria-labelledby="published-heading" className="scroll-mt-24 border-t border-line">
        <Container className="section-compact">
          <Reveal className="max-w-3xl">
            <h2 id="published-heading" className="font-display text-h3 text-ink">
              {published.heading}
            </h2>
            <p className="mt-3 text-body-lg text-ink/80">{published.lead}</p>
            <div className="mt-6 rounded-2xl border border-line bg-white p-6 sm:p-8">
              <p className="text-body-lg italic leading-relaxed text-ink">{published.text}</p>
              <a
                href={published.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-body font-medium text-teal-deep underline decoration-teal-deep/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                {published.linkLabel} →
              </a>
            </div>
            <p className="mt-4 text-body text-ink/75">{published.scope}</p>
            {STORY && (
              <>
                <h3 className="mt-10 font-display text-title text-ink">{background.heading}</h3>
                <ul className="mt-3 flex flex-col gap-2 text-body text-ink/80">
                  {founderStory.bio.lines.map((line) => <li key={line}>{line}</li>)}
                </ul>
              </>
            )}
          </Reveal>
        </Container>
      </section>

      {/* The simulator, two trips side by side */}
      <section aria-labelledby="simulator-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-compact">
          <Reveal className="max-w-3xl">
            <h2 id="simulator-heading" className="font-display text-h3 text-ink">
              {simulator.heading}
            </h2>
            <p className="mt-3 text-body-lg text-ink/80">{simulator.lead}</p>
          </Reveal>
          <Reveal delay={80} className="mt-8 max-w-3xl rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-eyebrow font-semibold uppercase text-teal-deep">{simulator.method}</p>
              <SimulatedBadge />
            </div>
            <dl className="mt-5 grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))]">
              {trips.map((t) => (
                <div key={t.label} className={`rounded-xl p-5 ${t.alert ? "bg-alert-bg" : "bg-teal-deep/[0.08]"}`}>
                  <dt className="text-body font-medium text-ink">{t.label}</dt>
                  <dd className={`mt-1 font-display text-title tabular-nums ${t.alert ? "text-alert" : "text-teal-deep"}`}>
                    {simulator.above(t.outcome.minutesAbove, LIMIT)}
                  </dd>
                  <dd className="mt-1 text-small text-ink/75">{simulator.peak(formatTemp(t.outcome.peak))}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 flex flex-wrap justify-between gap-x-4 border-t border-line pt-4 text-body">
              <span className="text-ink/75">{simulator.source}</span>
              <span className="font-semibold text-ink">{simulator.sourceValue}</span>
            </div>
          </Reveal>
          {W && (
            <ul className="mt-8 flex max-w-3xl flex-col gap-3 text-body text-ink/80">
              {simulator.limits(LIMIT, W.at, W.minutesToLimit.toFixed(1), LEAD).map((line) => (
                <li key={line} className="flex gap-3">
                  <span aria-hidden="true" className="text-teal-deep">•</span>
                  {line}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {/* What comes next */}
      <section aria-labelledby="next-heading" className="border-t border-line">
        <Container className="section-compact">
          <Reveal className="max-w-3xl">
            <h2 id="next-heading" className="font-display text-h3 text-ink">
              {next.heading}
            </h2>
            <p className="mt-3 text-body-lg text-ink/80">{next.lead}</p>
            <ul className="mt-4 flex flex-col gap-3 text-body-lg text-ink/80">
              {next.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-teal-deep">•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-body text-ink/70">{next.note}</p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/** Six aims. Goals only: nothing here has been shown yet. */
function Goals() {
  return (
    <section id="goals" aria-labelledby="goals-heading" className="scroll-mt-20 border-t border-line">
      <Container className="section-standard">
        <h2 id="goals-heading" className="font-display text-h2 text-ink">{goals.heading}</h2>
        <p className="mt-4 max-w-2xl text-body-lg text-ink/80">{goals.lead}</p>
        <dl className="mt-10 grid gap-x-16 md:grid-cols-2">
          {goals.items.map((g) => (
            <div key={g.name} className="border-t border-line py-6">
              <dt className="font-display text-title text-ink">{g.name}</dt>
              <dd className="mt-2 max-w-prose text-body text-ink/80">{g.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
