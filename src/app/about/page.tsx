import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import { founderStory, intro, tested, toLearn } from "@/lib/content/about";
import { about } from "@/lib/content/story";
import { STORY } from "@/lib/features";
import Link from "next/link";
import { textLink } from "@/components/story/ui";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About | FARMILY Technologies",
  description:
    "Who is behind FARMILY, what has been tested so far, and what we still need to learn about chilled deliveries that get questioned.",
});

export default function AboutPage() {
  const bio = founderStory.bio;
  const top = STORY ? about : intro;
  return (
    <>
      <PageHero
        eyebrow={intro.eyebrow}
        title={top.headline}
        backdrop={{ image: "/images/backgrounds/about-crate-handover.webp" }}
      >
        <p>{top.body}</p>
        <Button href={top.cta.href} className="mt-7">
          {top.cta.label}
        </Button>
      </PageHero>

      {STORY && <Purpose />}

      <section>
        <Container className="section-standard">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <h2 className="font-display text-h3 text-ink">{tested.heading}</h2>
              <p className="mt-4 max-w-xl text-body-lg text-ink/80">{tested.body}</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="font-display text-h3 text-ink">{toLearn.heading}</h2>
              <ul className="mt-4 flex max-w-xl flex-col gap-3 text-body-lg text-ink/80">
                {toLearn.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-teal-deep">•</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 max-w-xl text-body text-ink/80">{toLearn.trial}</p>
              <Button href={toLearn.cta.href} variant="ghost" className="mt-7">
                {toLearn.cta.label}
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {STORY && <People />}

      {/* Background: only facts that can be checked. The redesign keeps it on Research. */}
      {!STORY && <section aria-labelledby="background-heading" className="border-t border-line bg-paper-deep">
        <Container className="section-compact">
          <h2 id="background-heading" className="font-display text-h3 text-ink">
            {founderStory.heading}
          </h2>
          <div className="mt-5 max-w-2xl space-y-2 text-body text-ink/80">
            {bio.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p>
              {bio.publication.lead}{" "}
              <a
                href={bio.publication.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-deep underline decoration-teal-deep/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                &ldquo;{bio.publication.title}&rdquo;
              </a>{" "}
              ({bio.publication.source}).
            </p>
          </div>
        </Container>
      </section>}
    </>
  );
}

/** Mission, vision and values, kept short. */
function Purpose() {
  return (
    <section aria-label="Mission, vision and values" className="border-b border-line bg-white">
      <Container className="section-compact">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          {[
            { heading: about.missionHeading, text: about.mission },
            { heading: about.visionHeading, text: about.vision },
          ].map((x) => (
            <div key={x.heading}>
              <h2 className="text-body font-semibold text-teal-deep">{x.heading}</h2>
              <p className="mt-2 font-display text-title text-balance text-ink">{x.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-body-lg text-ink/80">{about.focus}</p>
        <h2 className="mt-12 font-display text-h3 text-ink">{about.valuesHeading}</h2>
        <dl className="mt-5 grid gap-x-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {about.values.map((v) => (
            <div key={v.name} className="border-t-2 border-teal-deep py-4">
              <dt className="text-body-lg font-semibold text-ink">{v.name}</dt>
              <dd className="mt-1 text-body text-ink/80">{v.text}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function People() {
  return (
    <section className="border-t border-line bg-paper-deep">
      <Container className="grid gap-12 section-standard md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-display text-h3 text-ink">{about.whoHeading}</h2>
          <p className="mt-1 text-body font-semibold text-teal-deep">{about.whoRole}</p>
          <p className="mt-4 max-w-xl text-body-lg text-ink/80">{about.who}</p>
          <Link href={about.research.href} className={`${textLink} mt-3`}>{about.research.label}</Link>
        </div>
        <div>
          <h2 className="font-display text-h3 text-ink">{about.ideasHeading}</h2>
          <ol className="mt-4 max-w-xl text-body-lg text-ink/80">
            {about.ideas.map((idea) => <li key={idea} className="border-t border-line py-3">{idea}</li>)}
          </ol>
          <p className="mt-3 max-w-xl text-body text-ink/80">{about.ideasNote}</p>
        </div>
      </Container>
    </section>
  );
}
