import Link from "next/link";
import Reveal from "@/components/Reveal";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { SURVEY_URL } from "@/lib/content/showcase";
import { closing as t } from "@/lib/content/story";

const link = "inline-flex min-h-11 items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper";

/** Two ways on, one for each side of a delivery, and a quieter third. */
export default function Closing() {
  return (
    <section aria-labelledby="closing-heading" className="bg-ink text-paper">
      <Container className="section-standard">
        <Reveal>
          <h2 id="closing-heading" className="max-w-[22ch] font-display text-h2">{t.headline}</h2>
          <p className="mt-5 max-w-2xl text-body-lg text-paper/85">{t.body}</p>
          <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-x-16">
            {t.paths.map((p, i) => (
              <li key={p.audience} className="flex flex-col items-start border-t border-paper/25 pt-6">
                <p className="text-body font-medium text-mint">{p.audience}</p>
                <h3 className="mt-2 font-display text-h3">{p.heading}</h3>
                <p className="mt-3 mb-6 max-w-md text-body text-paper/85">{p.text}</p>
                <Button href={p.action.href} variant={i ? "ghostOnDark" : "onDark"} className="mt-auto">{p.action.label}</Button>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-x-7 border-t border-paper/25 pt-4">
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
