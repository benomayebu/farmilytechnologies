import Image from "next/image";
import Reveal from "@/components/Reveal";
import { journey } from "@/lib/content/home";

/**
 * Three tasks on the S2-DEMO delivery: dispatch, in transit, receiving.
 * Each card has one photo, a short heading and one sentence, so a visitor
 * gets the story before opening the interactive demo. The photos were made
 * with a fade for text overlays, so each is cropped to its subject.
 */
export default function JourneySteps() {
  return (
    <ol className="mt-12 grid gap-5 md:grid-cols-3">
      {journey.steps.map((step, i) => (
        <li key={step.key}>
          <Reveal
            delay={i * 80}
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white"
          >
            <div className="relative aspect-[16/10] bg-paper-deep">
              <Image
                src={step.image}
                alt={step.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
                style={{ objectPosition: step.position }}
              />
            </div>
            <div className="p-6">
              <p className="text-small font-semibold tabular-nums text-teal-deep">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 font-display text-title text-ink">{step.title}</h3>
              <p className="mt-2 text-body text-ink/75">{step.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
