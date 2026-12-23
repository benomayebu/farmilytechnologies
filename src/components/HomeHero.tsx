import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Link from "next/link";
import SectionBackdrop from "@/components/ui/SectionBackdrop";
import JourneyNav from "@/components/journey/JourneyNav";
import { hero, heroFacts } from "@/lib/content/home";
import { OUTCOME, formatTemp } from "@/lib/demoShipment";

/**
 * Chapter 1, the dock. The truck has the right side, the headline asks the
 * question, and one line keeps the peak and the unknown in view. The chapter
 * bar underneath leads into the rest of the shipment.
 */
export default function HomeHero() {
  const facts = heroFacts(formatTemp(OUTCOME.peak));
  return (
    <>
    <section className="relative isolate flex items-center overflow-hidden bg-ink text-paper lg:min-h-[min(800px,calc(100svh-8.2rem))]">
      {/* The photo sits a little right of the page, so the cab clears the headline. */}
      <div aria-hidden="true" className="absolute inset-0 -z-20 lg:left-[7%] lg:-right-[7%]">
        <SectionBackdrop
          image="/images/inside/dock.webp"
          mobileImage="/images/inside/dock-mobile.webp"
          position="25% center"
          mobilePosition="center"
          band={{ below: "lg", height: "13rem", fade: "var(--ink)" }}
        />
      </div>
      <div
        aria-hidden="true"
        className="section-backdrop absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink from-15% via-ink/75 via-42% to-transparent to-62% xl:from-8% xl:via-ink/60 xl:via-35% xl:to-55% lg:block"
      />
      <Container className="relative w-full section-standard max-lg:pt-[13.5rem] lg:py-16">
        <div className="lg:max-w-[27rem]">
          <p className="text-body font-medium text-paper/80">{hero.audience}</p>
          <h1 className="mt-4 font-display text-display text-paper max-sm:text-[2.5rem] lg:mt-6">{hero.headline}</h1>
          <p className="mt-5 text-body-lg text-paper/85 lg:mt-7">
            {hero.subLine}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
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
          <ul className="mt-7 flex flex-wrap gap-x-2 gap-y-1 text-small font-medium text-mint">
            {facts.map((f, i) => (
              <li key={f}>
                {f}
                {i < facts.length - 1 && <span aria-hidden="true" className="ml-2 text-paper/50">·</span>}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-small text-paper/75">{hero.status}</p>
        </div>
      </Container>
    </section>
    <JourneyNav page="/" current="dock" />
    </>
  );
}
