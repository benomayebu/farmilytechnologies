import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/Reveal";
import HomeHero from "@/components/HomeHero";
import HomeHeroReport from "@/components/HomeHeroReport";
import { INSIDE_DELIVERY } from "@/lib/features";
import RolePreview from "@/components/RolePreview";
import {
  closingCta,
  perspectives,
  sensors,
  testing,
} from "@/lib/content/home";

export default function Home() {
  return (
    <>
      {INSIDE_DELIVERY ? <HomeHero /> : <HomeHeroReport />}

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
