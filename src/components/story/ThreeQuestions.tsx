import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import SensorSpots from "@/components/story/SensorSpots";
import { textLink } from "@/components/story/ui";
import { questions as t } from "@/lib/content/story";
import { KINGFISH as K, KINGFISH_COVERAGE as C, formatTime } from "@/lib/designShipments";

function Rows({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <dl className="mt-5">
      {rows.map((r) => (
        <div key={r.label} className="border-t border-line py-2.5">
          <dt className="text-small text-ink/75">{r.label}</dt>
          <dd className="text-body font-semibold text-ink">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Head({ stage, status, question }: { stage: string; status: string; question: string }) {
  return (
    <>
      <p className="mt-6 flex items-center md:max-lg:mt-0 gap-2.5 text-body font-semibold text-teal-deep">
        {stage}
        <span className={`rounded-md px-2 py-0.5 text-small font-medium text-ink ${status === "Simulated" ? "bg-mint/60" : "border border-dashed border-ink/45"}`}>{status}</span>
      </p>
      <h3 className="mt-1 font-display text-title text-ink">{question}</h3>
    </>
  );
}

function Photo({ src, alt }: { src: string; alt: string }) {
  return <Image src={src} alt={alt} width={640} height={400} sizes="(min-width: 1024px) 370px, (min-width: 768px) 45vw, 92vw" className="aspect-[16/10] w-full rounded-xl object-cover" />;
}

/** Tablets held upright: the picture beside its words. */
const BESIDE = "md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:items-start md:max-lg:gap-x-10";

/** Loading, transport and arrival of SIM-1060. Nothing was recorded before
 *  loading or on arrival, and the cards say so. */
export default function ThreeQuestions() {
  return (
    <section aria-labelledby="questions-heading" className="border-t border-line bg-white">
      <Container className="section-standard">
        <Reveal className="max-w-2xl">
          <p className="text-small font-semibold text-teal-deep">{t.shipment(K.id, K.cargo)}</p>
          <h2 id="questions-heading" className="mt-3 font-display text-h2 text-ink">{t.headline}</h2>
          <p className="mt-4 text-body-lg text-ink/80">{t.body}</p>
        </Reveal>
        <ol className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          <li className={BESIDE}>
            <Photo {...t.loading.photo} />
            <div>
              <Head {...t.loading} />
              <Rows rows={t.loading.rows(formatTime(K.air[0].at))} />
              <p className="border-t border-line pt-3 text-body text-ink/80">{t.loading.note}</p>
            </div>
          </li>
          <li>
            <SensorSpots className={BESIDE} note={t.transit.note(C.total - C.minutes)}>
              <Head {...t.transit} />
            </SensorSpots>
          </li>
          <li className={BESIDE}>
            <Photo {...t.arrival.photo} />
            <div>
              <Head {...t.arrival} />
              <Rows rows={t.arrival.rows(C.minutes, C.total, formatTime(K.delivered))} />
              <p className="border-t border-line pt-3 text-body text-ink/80">{t.arrival.note}</p>
            </div>
          </li>
        </ol>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <Link href={t.link.href} className={textLink}>{t.link.label}</Link>
          <p className="text-small text-ink/75">{t.illustration}</p>
        </div>
      </Container>
    </section>
  );
}
