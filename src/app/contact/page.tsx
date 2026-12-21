import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | FARMILY",
  description:
    "Tell us what delayed your last delivery review, or that your current process works well. We'd like to hear from people who send, transport or receive chilled food.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="What delayed your last delivery review?"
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
                Say so in your message, with the kind of loads you handle.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
