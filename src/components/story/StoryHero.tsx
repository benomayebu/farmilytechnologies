import Link from "next/link";
import { getImageProps } from "next/image";
import Container from "@/components/ui/Container";
import { ArrowRight } from "@/components/icons";
import { hero, simulated } from "@/lib/content/story";

// Wider than the photo, the picture stops growing (.hero-photo in globals.css).
const WIDE = "(min-width: 1936px) 1920px, 100vw";
const wide = getImageProps({ src: "/images/backgrounds/home-loading-dock-dusk.webp", alt: "", width: 1672, height: 941, sizes: WIDE }).props;
const narrow = getImageProps({ src: "/images/inside/dock-dusk-phone.webp", alt: "", width: 670, height: 536, sizes: "100vw", loading: "eager" }).props;

/** The dock at dusk. The headline sits on the dark warehouse wall, and on
 *  small screens the truck comes under the words, never behind them. */
export default function StoryHero() {
  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-ink text-paper lg:min-h-[min(46rem,calc(100svh-5rem))] lg:justify-center">
      <Container className="hero-words relative pt-12 pb-2 sm:pt-16 lg:py-20">
        <p className="text-body font-medium text-balance text-mint">{hero.audience}</p>
        <h1 className="mt-5 max-w-[20ch] font-display text-display">
          {hero.headline[0]} <span className="block text-mint">{hero.headline[1]}</span>
        </h1>
        <p className="mt-6 max-w-[31rem] text-body-lg text-paper/85">{hero.body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          {/* A plain anchor, so the browser moves focus to the heading. */}
          <a
            href={hero.primary.href}
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-(--btn-radius) bg-mint px-5 py-3.5 sm:px-6 text-body font-semibold text-ink transition-[background-color,transform] duration-150 ease-out hover:bg-paper active:scale-[0.97]"
          >
            {hero.primary.label}
            <ArrowRight className="h-4 w-4 shrink-0 rotate-90" />
          </a>
          <Link
            href={hero.secondary.href}
            className="inline-flex min-h-11 items-center text-body font-medium underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper"
          >
            {hero.secondary.label}
          </Link>
        </div>
        <p className="mt-8 text-small text-paper/80 lg:mt-12">{simulated}</p>
      </Container>
      <div className="section-backdrop hero-photo relative -z-10 aspect-[5/4] w-full sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        <picture>
          <source media="(min-width: 1024px)" srcSet={wide.srcSet} sizes={WIDE} />
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img {...narrow} fetchPriority="high" className="hero-settle h-full w-full object-cover object-right lg:object-[right_58%]" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink to-transparent to-35% lg:bg-gradient-to-r lg:from-ink lg:from-15% lg:via-ink/85 lg:via-54% lg:to-ink/0 lg:to-80% xl:via-42% xl:to-72%" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-t from-ink/60 to-transparent to-40% lg:block" />
      </div>
    </section>
  );
}
