import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { pilot } from "@/lib/content/showcase";
import { statusItems } from "@/lib/content/story";
import { STORY } from "@/lib/features";
import { status } from "@/lib/content/solution";

/** Where things stand. Update the lists as milestones finish. */
export default function Status() {
  return (
    <section id="status" aria-labelledby="status-heading" className="scroll-mt-20 border-t border-line bg-paper-deep">
      <Container className="section-compact">
        <p className="text-eyebrow font-semibold uppercase text-teal-deep">
          {status.eyebrow}
        </p>
        <h2 id="status-heading" className="mt-4 font-display text-h3 text-ink">
          {status.headline}
        </h2>
        <p className="mt-4 max-w-2xl text-body text-ink/75">{status.note}</p>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {status.groups.map((group) => (
            <div key={group.key} className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-display text-title text-ink">{group.label}</h3>
              <ul className="mt-4 flex flex-col gap-2 text-body text-ink/75">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-teal-deep">•</span>
                    {(STORY && statusItems[item]) || item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Button href={pilot.primary.href} className="mt-10">{pilot.primary.label}</Button>
      </Container>
    </section>
  );
}
