import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/PageHero";
import Journey from "@/components/journey/Journey";
import HowItWorksDemo from "@/components/how-it-works/Demo";
import FaqAccordion from "@/components/how-it-works/FaqAccordion";
import LateEvidence from "@/components/showcase/LateEvidence";
import Steps from "@/components/showcase/Steps";
import Link from "next/link";
import Status from "@/components/Status";
import { textLink } from "@/components/story/ui";
import Button from "@/components/ui/Button";
import { INSIDE_DELIVERY, STORY } from "@/lib/features";
import { closing, how } from "@/lib/content/story";
import { film, intro } from "@/lib/content/solution";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/solution",
  title: "How FARMILY Works | Cold Chain Monitoring Demo",
  description:
    "Follow one simulated refrigerated delivery as the loading team, the distributor and the buyer: what the sensor measured, when a warning appeared, and what is still missing.",
});

const introLink =
  "inline-flex min-h-11 items-center text-body font-medium text-mint underline decoration-mint/50 underline-offset-4 transition-colors duration-150 hover:decoration-mint";

export default function SolutionPage() {
  return STORY ? <StoryPage /> : <EarlierPage />;
}

/** The kingfish delivery first, then late readings, then the demo to try. */
function StoryPage() {
  return (
    <>
      <PageHero eyebrow={intro.eyebrow} title={intro.headline} tone="dark" compact>
        <p>{how.sub}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={how.start.href} className={introLink}>{how.start.label}</a>
          <a href={how.demo.href} className={introLink}>{how.demo.label}</a>
        </div>
      </PageHero>
      <Steps />
      <LateEvidence />
      <section aria-labelledby="try-heading" className="bg-ink text-paper">
        <Container className="pt-14 pb-10 sm:pt-20">
          <p className="text-small font-semibold text-mint">{how.tryEyebrow}</p>
          <h2 id="try-heading" className="mt-3 font-display text-h2">{how.tryHeading}</h2>
          <p className="mt-4 max-w-2xl text-body-lg text-paper/85">{how.tryBody}</p>
        </Container>
      </section>
      {INSIDE_DELIVERY ? <Journey /> : <HowItWorksDemo />}
      <Extras />
      <section aria-labelledby="stands-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-compact">
          <h2 id="stands-heading" className="font-display text-h3 text-ink">{how.statusHeading}</h2>
          <p className="mt-3 max-w-2xl text-body text-ink/80">{how.statusBody}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href={closing.paths[0].action.href}>{closing.paths[0].action.label}</Button>
            <Link href={how.statusLink.href} className={textLink}>{how.statusLink.label}</Link>
          </div>
        </Container>
      </section>
    </>
  );
}

function EarlierPage() {
  return (
    <>
      {/* A short intro on the same navy as the journey, so the page opens as
          one scene. */}
      <PageHero eyebrow={intro.eyebrow} title={intro.headline} tone="dark" compact>
        <p>{intro.sub}</p>
        {/* Plain anchors; the journey and the demo handle same-page links. */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={INSIDE_DELIVERY ? intro.start.href : "#demo"} className={introLink}>
            {INSIDE_DELIVERY ? intro.start.label : intro.startDemo}
          </a>
          <a href={intro.review.href} className={introLink}>
            {intro.review.label}
          </a>
        </div>
      </PageHero>

      {INSIDE_DELIVERY ? <Journey /> : <HowItWorksDemo />}

      <Extras />
      <Steps />
      <LateEvidence />
      <Status />
    </>
  );
}

/** Questions, and the recap film of S2-DEMO. */
function Extras() {
  return (
    <>
      <section aria-label="Questions">
        <Container className="pb-16 sm:pb-20">
          <FaqAccordion />
        </Container>
      </section>

      {/* Optional recap film: no autoplay, nothing loads until play. */}
      <section aria-labelledby="film-heading" className="border-t border-line">
        <Container className="section-compact">
          <p className="text-eyebrow font-semibold uppercase text-teal-deep">{film.eyebrow}</p>
          <h2 id="film-heading" className="mt-4 font-display text-h3 text-ink">
            {film.headline}
          </h2>
          <p className="mt-3 max-w-2xl text-body text-ink/75">{film.sub}</p>
          <figure className="mt-8 max-w-4xl">
            <video
              controls
              preload="none"
              playsInline
              poster={film.poster}
              width={1440}
              height={900}
              aria-describedby="film-transcript"
              className="aspect-[8/5] h-auto w-full rounded-2xl bg-ink"
            >
              <source src={film.src} type="video/mp4" />
              <a href={film.src}>{film.fallback}</a>
            </video>
            <figcaption className="mt-3 text-small text-ink/75">{film.note}</figcaption>
          </figure>
          <details className="group mt-4 max-w-2xl">
            <summary className="inline-flex min-h-11 cursor-pointer items-center text-body font-medium text-teal-deep underline decoration-teal-deep/40 underline-offset-4 hover:decoration-teal-deep">
              {film.transcriptToggle}
            </summary>
            <div id="film-transcript" className="mt-2 flex flex-col gap-2 text-body text-ink/80">
              {film.transcript.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </details>
        </Container>
      </section>
    </>
  );
}
