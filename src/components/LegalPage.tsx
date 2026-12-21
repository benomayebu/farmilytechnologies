import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import { lastUpdated } from "@/lib/content/legal";

type Section = {
  heading: string;
  body: readonly string[];
};

/** "3. Who we share it with" -> "who-we-share-it-with" */
const slug = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * A plain reading layout for the privacy policy and terms: a light page, a
 * line length of about 70 characters, the updated date up front, and a list
 * of contents that links to each heading. The only decoration is a small
 * line drawing in the title strip, hidden on phones; nothing sits behind the
 * text and nothing animates. The wording comes unchanged from
 * src/lib/content/legal.ts.
 */
export default function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  illustration,
  updated = lastUpdated,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: readonly Section[];
  /** Decorative line drawing for the title strip, e.g. a padlock. */
  illustration?: string;
  /** "Last updated" date, if this page changed apart from the other. */
  updated?: string;
}) {
  return (
    <article className="bg-paper">
      <header className="border-b border-line bg-paper-deep">
        <Container className="relative py-12 sm:py-16">
          <div className="max-w-[70ch] md:pr-64">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-4 font-display text-h1 text-ink">{title}</h1>
            <p className="mt-4 text-small text-ink/75">Last updated {updated}</p>
          </div>
          {illustration && (
            <Image
              src={illustration}
              alt=""
              aria-hidden="true"
              width={360}
              height={200}
              unoptimized
              loading="eager"
              className="section-backdrop pointer-events-none absolute top-1/2 right-6 hidden h-auto w-56 -translate-y-1/2 md:block lg:w-72"
            />
          )}
        </Container>
      </header>
      <Container className="pt-10 pb-16 sm:pb-20">
        <div className="max-w-[70ch]">
          <p className="text-body-lg text-ink/80">{intro}</p>

          <nav aria-labelledby="contents-heading" className="mt-10 rounded-2xl border border-line bg-white p-6">
            <h2 id="contents-heading" className="scroll-mt-24 text-small font-semibold text-ink">
              Contents
            </h2>
            <ol className="mt-3 flex flex-col gap-1 text-body">
              {sections.map((section) => (
                <li key={section.heading}>
                  <a
                    href={`#${slug(section.heading)}`}
                    className="inline-flex min-h-11 items-center text-teal-deep underline decoration-teal-deep/30 underline-offset-4 hover:decoration-teal-deep"
                  >
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-12 flex flex-col gap-10">
            {sections.map((section) => (
              <section key={section.heading} id={slug(section.heading)} className="scroll-mt-24">
                <h2 className="font-display text-title text-ink">{section.heading}</h2>
                <div className="mt-3 flex flex-col gap-3">
                  {section.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 30)} className="text-body text-ink/80 [overflow-wrap:anywhere]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-body">
            <a href="#contents-heading" className="inline-flex min-h-11 items-center text-teal-deep underline decoration-teal-deep/30 underline-offset-4 hover:decoration-teal-deep">
              Back to contents
            </a>
            <Link href="/" className="inline-flex min-h-11 items-center text-teal-deep underline decoration-teal-deep/30 underline-offset-4 hover:decoration-teal-deep">
              Return to the home page
            </Link>
          </p>
        </div>
      </Container>
    </article>
  );
}
