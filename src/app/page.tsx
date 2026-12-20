import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/ui/SectionBackdrop";
import HeroReport from "@/components/HeroReport";
import JourneySteps from "@/components/JourneySteps";
import {
  closingCta,
  existingLogger,
  hero,
  journey,
} from "@/lib/content/home";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex items-center overflow-hidden bg-ink text-paper lg:min-h-[min(840px,calc(100svh-5rem))]">
        {/* Still photo: it sits behind the text, so it should not move. The
            navy gradient is strongest behind the headline and buttons on the
            left and opens up toward the truck on the right. */}
        <SectionBackdrop
          image="/images/backgrounds/home-loading-dock-dusk.webp"
          position="right center"
          mobilePosition="right center"
          imageClassName="animate-illustration-in"
          overlay="lg:bg-gradient-to-r lg:from-ink/90 lg:from-30% lg:via-ink/55 lg:via-55% lg:to-transparent lg:to-75% xl:from-ink/70 xl:from-10% xl:via-ink/25 xl:via-40% xl:to-55%"
          band={{ below: "lg", height: "12rem", fade: "var(--ink)" }}
        />
        <div
          aria-hidden="true"
          className="section-backdrop pointer-events-none absolute inset-0 -z-10 hidden bg-gradient-to-t from-ink/50 via-transparent via-30% to-transparent lg:block"
        />

        <Container className="relative grid gap-x-14 section-standard max-lg:pt-[11rem] lg:grid-cols-[minmax(0,1fr)_27rem] xl:grid-cols-[minmax(0,1fr)_30rem] lg:gap-x-12 lg:py-16">
          {/* The question. On large screens the report card sits beside the
              text; on small screens the actions come straight after it. */}
          <div className="max-w-3xl lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="text-body font-medium text-paper/80">
              {hero.audience}
            </p>
            <h1 className="mt-6 font-display text-display text-paper">
              {hero.headline}
            </h1>
            <p className="mt-7 max-w-xl text-body-lg text-paper/80 sm:text-xl">
              {hero.subLine}
            </p>
          </div>

          {/* One buyer report, simulated and labelled as such. On small
              screens it comes after the actions and status line. */}
          <div className="order-last mt-10 w-full max-w-md lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:max-w-none lg:self-center">
            <div className="animate-hero-card">
              <HeroReport />
            </div>
          </div>

          <div className="max-w-3xl lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="mt-10 lg:mt-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={hero.primaryCta.href} variant="onDark">
                  {hero.primaryCta.label}
                </Button>
                <Link
                  href={hero.secondaryCta.href}
                  className="inline-flex min-h-11 items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper"
                >
                  {hero.secondaryCta.label}
                </Link>
              </div>
              <p className="mt-5 text-small text-paper/70">{hero.status}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Follow one delivery: three tasks, then one way into the demo */}
      <section aria-labelledby="how-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-spacious">
          <Reveal className="max-w-3xl">
            <Eyebrow>{journey.eyebrow}</Eyebrow>
            <h2 id="how-heading" className="mt-4 font-display text-h2 text-ink">
              {journey.headline}
            </h2>
          </Reveal>

          <JourneySteps />

          <Reveal className="mt-12 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-body text-ink/75">{journey.demoNote}</p>
            <Button href={journey.cta.href} variant="primary" className="shrink-0">
              {journey.cta.label}
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Already using a logger: no compatibility claims, just a question */}
      <section aria-labelledby="logger-heading" className="border-t border-line">
        <Container className="section-standard">
          <Reveal className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h2 id="logger-heading" className="font-display text-h2 text-ink">
                {existingLogger.headline}
              </h2>
              <p className="mt-4 text-body-lg text-ink/75">{existingLogger.body}</p>
            </div>
            <Button href={existingLogger.cta.href} variant="ghost" className="shrink-0">
              {existingLogger.cta.label}
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Closing invitation */}
      <section aria-labelledby="closing-heading" className="bg-ink text-paper">
        <Container className="section-standard">
          <Reveal className="max-w-2xl">
            <h2 id="closing-heading" className="font-display text-h2">
              {closingCta.headline}
            </h2>
            <p className="mt-4 text-body-lg text-paper/80">{closingCta.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={closingCta.primary.href} variant="onDark">
                {closingCta.primary.label}
              </Button>
              <Link
                href={closingCta.secondary.href}
                className="inline-flex min-h-11 items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper"
              >
                {closingCta.secondary.label}
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
