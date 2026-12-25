import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { SURVEY_URL, pilot } from "@/lib/content/showcase";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/contact",
  title: "Contact and Pilots | FARMILY Technologies",
  description:
    "Tell us how your last delivery review went, including if your current process works well. We'd like to hear from people who send, transport or receive chilled food.",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="How did your last delivery review go?"
        backdrop={{ image: "/images/backgrounds/contact-symbols.webp" }}
      >
        <p>
          We&apos;d like to hear from people who send, transport or receive
          chilled food. A short description is enough. Please leave out
          customer names and shipment IDs.
        </p>
        <p className="mt-4">
          If your current process works well, tell us that too. It helps us
          just as much.
        </p>
      </PageHero>

      <section className="bg-paper">
        <Container className="grid gap-14 section-compact md:grid-cols-[2fr_1fr] md:gap-20">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal delay={100} className="flex flex-col gap-8 text-body">
            <div>
              <h2 className="font-display text-lg text-ink">Prefer email?</h2>
              <a
                href="mailto:benjamin.omayebu@farmilytechnologies.com"
                className="mt-1 inline-block py-3 text-teal-deep underline [overflow-wrap:anywhere] decoration-teal-deep/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                benjamin.omayebu@farmilytechnologies.com
              </a>
            </div>
            <div>
              <h2 className="font-display text-lg text-ink">Interested in a pilot?</h2>
              <p className="mt-2 text-ink/75">
                Choose &ldquo;Pilot enquiry&rdquo; and tell us the kind of loads you handle.
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg text-ink">Work in cold chain?</h2>
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block py-3 text-teal-deep underline decoration-teal-deep/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                Share your experience
              </a>
              <p className="text-small text-ink/75">{pilot.survey.note}</p>
            </div>
            <div>
              <h2 className="font-display text-lg text-ink">Investor or potential partner?</h2>
              <p className="mt-2 text-ink/75">
                Use the form or email. Both go to Benjamin, the founder.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
