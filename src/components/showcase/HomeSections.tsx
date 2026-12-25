import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { ChartShot, DesignNote, PhoneShot } from "@/components/showcase/Screens";
import { sensors } from "@/lib/content/home";
import { SAMPLE_REPORT, SURVEY_URL, buyer, pictures, pilot, product } from "@/lib/content/showcase";
import { formatTemp } from "@/lib/demoShipment";
import { KINGFISH, KINGFISH_RESULT as R } from "@/lib/designShipments";

const degrees = (t: number) => formatTemp(t).replace(".0", "");
const lot = product.lot(KINGFISH.id, KINGFISH.cargo);
const textLink = "inline-flex min-h-11 items-center text-body font-medium underline underline-offset-4 transition-colors duration-150";

/** The new design's early warning, straight after the truck. */
export function ProductIntro() {
  const f = product.facts;
  const facts = [
    { label: f.air, value: formatTemp(R.warningTemp) },
    { label: f.limit, value: degrees(KINGFISH.limit) },
    { label: f.trend, value: f.rising },
    { label: f.eta, value: f.etaValue(KINGFISH.warning.estimate) },
  ];
  return (
    <section aria-labelledby="product-heading" className="bg-paper">
      <Container className="grid items-center gap-12 section-standard md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-16">
        <Reveal>
          <h2 id="product-heading" className="font-display text-h2 text-ink">{product.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/75">{product.body}</p>
          <p className="mt-8 text-eyebrow font-semibold uppercase text-teal-deep">{lot}</p>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line">
            {facts.map((x) => (
              <div key={x.label} className="flex flex-col justify-between bg-white p-4 sm:p-5">
                <dt className="text-small text-ink/75">{x.label}</dt>
                <dd className="mt-1 font-display text-title tabular-nums text-ink">{x.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-small text-ink/75">{product.estimate(KINGFISH.warning.estimate, R.warningLead)}</p>
          <p className="mt-2 text-small text-ink/75">{product.separate}</p>
          <Button href={product.cta.href} className="mt-7">{product.cta.label}</Button>
        </Reveal>
        <Reveal variant="materialize" delay={80}>
          <figure className="rounded-[2rem] bg-[#e3f3ec] px-6 py-10 sm:py-12">
            <PhoneShot picture={pictures.warningPhone} />
            <figcaption className="mt-6 text-center"><DesignNote className="text-ink/75" /></figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

/** Four questions a temperature graph may leave open. */
export function SensorQuestions() {
  return (
    <section aria-labelledby="sensors-heading" className="border-t border-line bg-paper-deep">
      <Container className="section-standard">
        <Reveal className="max-w-2xl">
          <h2 id="sensors-heading" className="font-display text-h2 text-ink">{sensors.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/75">{sensors.body}</p>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-10">
          <Reveal className="order-last lg:order-none">
            <figure>
              <Image src={sensors.photo.src} alt={sensors.photo.alt} width={1075} height={605} sizes="(min-width: 1024px) 440px, 90vw" className="aspect-video w-full rounded-2xl object-cover" />
              <figcaption className="mt-2 text-small text-ink/75">{sensors.photo.note}</figcaption>
            </figure>
            <ul className="mt-5 grid grid-cols-2 gap-4">
              {sensors.placements.map((p) => (
                <li key={p.label}>
                  {/* Small drawings; no resizing needed. */}
                  <Image src={p.src} alt="" width={200} height={140} unoptimized className="h-auto w-full rounded-xl ring-1 ring-line" />
                  <p className="mt-2 text-body font-semibold text-ink">{p.label}</p>
                  <p className="text-small text-ink/75">{p.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <dl className="grid h-full gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2">
              {sensors.pairs.map((p) => (
                <div key={p.question} className="bg-white p-6 sm:p-7">
                  <dt className="font-display text-title text-ink">{p.question}</dt>
                  <dd className="mt-2 text-body text-ink/75">
                    {p.answer}
                    {"link" in p && (
                      <Link href={p.link.href} className={`${textLink} text-teal-deep decoration-teal-deep/40 hover:decoration-teal-deep`}>
                        {p.link.label}
                      </Link>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** The buyer's report: what the air did, what the product did. */
export function BuyerReport() {
  const air = formatTemp(R.peak);
  const probe = formatTemp(R.probePeak);
  const f = buyer.figures;
  const figures = [
    { label: f.air, value: air },
    { label: f.probe, value: probe },
    { label: f.above, value: f.minutes(R.minutesAbove) },
    { label: f.measured, value: `${R.coverage}%` },
  ];
  return (
    <section aria-labelledby="buyer-heading" className="bg-ink text-paper">
      <Container className="section-spacious">
        <Reveal className="max-w-3xl">
          <p className="text-eyebrow font-semibold uppercase text-mint">{lot}</p>
          <h2 id="buyer-heading" className="mt-4 font-display text-h1">{buyer.headline(air)}</h2>
          <p className="mt-5 text-body-lg text-paper/85">{buyer.body(air, probe)}</p>
        </Reveal>
        <div className="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-12">
          <Reveal variant="materialize">
            {/* The chart needs width to be read, so phones get the phone screen. */}
            <figure>
              <div className="hidden md:block"><ChartShot picture={pictures.buyerChart} tone="dark" /></div>
              <div className="md:hidden"><PhoneShot picture={pictures.buyerPhone} /></div>
              <figcaption className="mt-5 text-small text-paper/75 max-md:text-center md:mt-1">
                <DesignNote />
                <p className="mt-1 md:hidden">{buyer.regular}</p>
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={80}>
            <dl>
              {figures.map((x) => (
                <div key={x.label} className="flex items-baseline justify-between gap-6 border-t border-paper/20 py-4 md:block lg:flex">
                  <dt className="text-body text-paper/80">{x.label}</dt>
                  <dd className="shrink-0 font-display text-h3 tabular-nums">{x.value}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-paper/20 pt-5 text-body font-medium text-paper">{buyer.safety}</p>
          </Reveal>
        </div>
        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={SAMPLE_REPORT}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center rounded-full bg-mint px-6 py-3.5 text-body font-medium tracking-wide text-ink transition-[background-color,transform] duration-200 ease-out hover:bg-paper active:scale-[0.97]"
            >
              {buyer.view}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={SAMPLE_REPORT} download className={`${textLink} text-paper decoration-paper/40 hover:decoration-paper`}>
              {buyer.download}
            </a>
          </div>
          <p className="mt-3 text-small text-paper/75">{buyer.fileNote}</p>
        </Reveal>
      </Container>
    </section>
  );
}

/** The invitation at the end of Home. A proposal, and it says so. */
export function PilotInvitation() {
  return (
    <section id="pilot" aria-labelledby="pilot-heading" className="scroll-mt-20 border-t border-line bg-paper">
      <Container className="section-standard">
        <Reveal className="grid items-start gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <div>
            <h2 id="pilot-heading" className="font-display text-h2 text-ink">{pilot.headline}</h2>
            <p className="mt-4 text-body-lg text-ink/75">{pilot.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={pilot.primary.href}>{pilot.primary.label}</Button>
              <Button href={SURVEY_URL} variant="ghost">{pilot.survey.label}</Button>
            </div>
            <p className="mt-3 text-small text-ink/75">{pilot.survey.note}</p>
            <p className="mt-6 text-body text-ink/75">
              {pilot.investor.lead}{" "}
              <Link href={pilot.investor.href} className={`${textLink} text-teal-deep decoration-teal-deep/40 hover:decoration-teal-deep`}>
                {pilot.investor.label}
              </Link>
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-line sm:p-8">
            <h3 className="font-display text-title text-ink">{pilot.proposed}</h3>
            <ul className="mt-4">
              {pilot.items.map((item) => (
                <li key={item} className="border-t border-line py-3 text-body text-ink">{item}</li>
              ))}
            </ul>
            <p className="border-t border-line pt-4 text-small text-ink/75">{pilot.status}</p>
            <Link href={pilot.research.href} className={`${textLink} text-small text-teal-deep decoration-teal-deep/40 hover:decoration-teal-deep`}>
              {pilot.research.label}
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
