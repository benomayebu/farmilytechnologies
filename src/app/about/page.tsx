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

function People() {
  return (
    <section className="border-t border-line bg-paper-deep">
      <Container className="grid gap-12 section-standard md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-display text-h3 text-ink">{about.whoHeading}</h2>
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
