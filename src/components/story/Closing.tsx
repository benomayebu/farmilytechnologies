import Link from "next/link";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { SURVEY_URL } from "@/lib/content/showcase";
import { closing as t } from "@/lib/content/story";

const link = "inline-flex min-h-11 items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper";

export default function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="bg-ink text-paper">
      <Container className="section-spacious">
        <Reveal>
          <h2 id="closing-heading" className="max-w-[20ch] font-display text-h1">{t.headline}</h2>
          <p className="mt-6 max-w-2xl text-body-lg text-paper/85">{t.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href={t.primary.href} variant="onDark">{t.primary.label}</Button>
            <Link href={t.pilot.href} className={link}>{t.pilot.label}</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 border-t border-paper/20 pt-4">
            <a href={SURVEY_URL} target="_blank" rel="noopener noreferrer" className={link}>
              {t.survey}<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link href={t.goals.href} className={link}>{t.goals.label}</Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
