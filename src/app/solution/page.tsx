import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/PageHero";
import HowItWorksDemo from "@/components/how-it-works/Demo";
import FaqAccordion from "@/components/how-it-works/FaqAccordion";
import AppScreens from "@/components/AppScreens";
import Button from "@/components/ui/Button";
import { film, intro, status } from "@/lib/content/solution";

export const metadata: Metadata = {
  title: "How it works | FARMILY",
  description:
    "Follow one simulated refrigerated delivery as the loading team, the distributor and the buyer: what the sensor measured, when a warning appeared, and what is still missing.",
};

export default function SolutionPage() {
  return (
    <>
      {/* A short intro, then straight into the demo. */}
      <PageHero
        eyebrow={intro.eyebrow}
        title={intro.headline}
        tone="dark"
        backdrop={{
          image: "/images/backgrounds/solution-loading-dock.webp",
          mobileImage: "/images/backgrounds/solution-loading-dock-mobile.webp",
          mobilePosition: "center",
          bandHeight: "11rem",
        }}
      >
        <p>{intro.sub}</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={intro.start.href} variant="onDark">
            {intro.start.label}
          </Button>
          {/* A plain anchor; the demo handles same-page links itself. */}
          <a
            href={intro.review.href}
            className="inline-flex min-h-11 items-center text-body font-medium text-mint underline decoration-mint/50 underline-offset-4 transition-colors duration-150 hover:decoration-mint"
          >
            {intro.review.label}
          </a>
        </div>
      </PageHero>

      <HowItWorksDemo />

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

      <div className="border-t border-line bg-paper-deep">
        <AppScreens />
      </div>

      {/* Where things stand. Update the lists as milestones finish. */}
      <section aria-labelledby="status-heading" className="border-t border-line">
        <Container className="section-compact">
          <p className="text-eyebrow font-semibold uppercase text-teal-deep">
            {status.eyebrow}
          </p>
          <h2 id="status-heading" className="mt-4 font-display text-h3 text-ink">
            {status.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-body text-ink/75">{status.note}</p>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {status.groups.map((group) => (
              <div key={group.key} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="font-display text-title text-ink">{group.label}</h3>
                <ul className="mt-4 flex flex-col gap-2 text-body text-ink/75">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-teal-deep">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
