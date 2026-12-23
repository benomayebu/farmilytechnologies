import Link from "next/link";
import HeroReport from "@/components/HeroReport";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionBackdrop from "@/components/ui/SectionBackdrop";
import { hero } from "@/lib/content/home";

/** The earlier Home hero, with the report card. Shown when the inside-the-truck
 *  journey is switched off (src/lib/features.ts). */
const primaryCta = { label: "Try a simulated shipment", href: "/solution#demo" };
const secondaryCta = { label: "Tell us about a delivery", href: "/contact" };

export default function HomeHeroReport() {
  return (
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
              <Button href={primaryCta.href} variant="onDark">
                {primaryCta.label}
              </Button>
              <Link
                href={secondaryCta.href}
                className="inline-flex min-h-11 items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper"
              >
                {secondaryCta.label}
              </Link>
            </div>
            <p className="mt-5 text-small text-paper/70">{hero.status}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
