import Link from "next/link";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/ui/SectionBackdrop";
import HeroReport from "@/components/HeroReport";
import RolePreview from "@/components/RolePreview";
import {
  closingCta,
  hero,
  perspectives,
  sensors,
  testing,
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

      {/* Already using sensors: three paired questions, no claims about
          other loggers. A compact row on desktop, a list on phones. */}
      <section aria-labelledby="sensors-heading" className="border-t border-line bg-paper">
        <Container className="section-standard">
          <Reveal className="max-w-2xl">
            <h2 id="sensors-heading" className="font-display text-h2 text-ink">
              {sensors.headline}
            </h2>
            <p className="mt-4 text-body-lg text-ink/75">{sensors.body}</p>
          </Reveal>
          <Reveal>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line md:grid-cols-3">
              {sensors.pairs.map((p) => (
                <div key={p.question} className="bg-white p-6 sm:p-7">
                  <dt className="font-display text-title text-ink">{p.question}</dt>
                  <dd className="mt-2 text-body text-ink/75">{p.answer}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* One delivery, three views: the demo's own cards, linking in */}
      <section aria-labelledby="perspectives-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-spacious">
          <Reveal className="max-w-3xl">
            <Eyebrow>{perspectives.eyebrow}</Eyebrow>
            <h2 id="perspectives-heading" className="mt-4 font-display text-h2 text-ink">
              {perspectives.headline}
            </h2>
          </Reveal>
          <RolePreview />
        </Container>
      </section>

      {/* What we're testing: simulation, the trial and the benefit apart */}
      <section aria-labelledby="testing-heading" className="border-t border-line bg-paper">
        <Container className="section-standard">
          <Reveal className="max-w-3xl">
            <h2 id="testing-heading" className="font-display text-h2 text-ink">
              {testing.headline}
            </h2>
            <p className="mt-4 text-body-lg text-ink">{testing.question}</p>
          </Reveal>
          <Reveal>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {testing.items.map((item) => (
                <li key={item.title} className="border-t-2 border-teal-deep pt-5">
                  <p className="font-display text-title text-ink">{item.title}</p>
                  <p className="mt-2 text-body text-ink/75">{item.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-10 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-body text-ink/75">{testing.examples}</p>
            <Button href={testing.cta.href} variant="ghost" className="shrink-0">
              {testing.cta.label}
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Closing invitation: one action */}
      <section aria-labelledby="closing-heading" className="bg-ink text-paper">
        <Container className="section-standard">
          <Reveal className="max-w-2xl">
            <h2 id="closing-heading" className="font-display text-h2">
              {closingCta.headline}
            </h2>
            <p className="mt-4 text-body-lg text-paper/80">{closingCta.body}</p>
            <div className="mt-8">
              <Button href={closingCta.primary.href} variant="onDark">
                {closingCta.primary.label}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
