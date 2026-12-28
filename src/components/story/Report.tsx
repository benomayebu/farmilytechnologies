import Link from "next/link";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { PhoneShot } from "@/components/showcase/Screens";
import ReportCard from "@/components/story/ReportCard";
import { textLink } from "@/components/story/ui";
import { SAMPLE_REPORT, pictures } from "@/lib/content/showcase";
import { report as t, simulated } from "@/lib/content/story";
import { formatTemp } from "@/lib/demoShipment";
import { KINGFISH as K, KINGFISH_RESULT as R } from "@/lib/designShipments";

export default function Report() {
  return (
    <section aria-labelledby="report-heading" className="border-t border-line bg-paper">
      <Container className="section-standard">
        <Reveal className="max-w-3xl">
          <h2 id="report-heading" className="font-display text-h2 text-ink">{t.headline}</h2>
          <p className="mt-4 max-w-2xl text-body-lg text-ink/80">{t.body(t.minutes(R.minutesAbove), formatTemp(K.limit).replace(".0", ""))}</p>
        </Reveal>
        <div className="mt-10 grid items-center gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          {/* Phones get the figures as text at full width instead of a small picture of a phone. */}
          <Reveal variant="materialize" className="max-lg:hidden">
            <figure>
              <PhoneShot picture={pictures.buyerPhone} />
              <figcaption className="mt-5 text-center text-small text-ink/75">{simulated}</figcaption>
            </figure>
          </Reveal>
          <Reveal>
            <ReportCard />
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
              <Button href={SAMPLE_REPORT} download>{t.download}</Button>
              <Link href={t.read.href} className={textLink}>{t.read.label}</Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
