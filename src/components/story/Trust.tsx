import Reveal from "@/components/Reveal";
import Container from "@/components/ui/Container";
import { trust as t } from "@/lib/content/story";

// A document, a sensor and a checklist, in one line weight.
const ICONS = {
  record: "M12 6h16l8 8v28H12zM28 6v8h8M18 22h12M18 28h12M18 34h7",
  sensor: "M16 14h16v28H16zM21 34h6M24 22v5M17 8c4-3 10-3 14 0",
  checklist: "M10 10h28v32H10zM18 6h12v8H18zM16 23l2 2 4-4M26 23h7M16 33l2 2 4-4M26 33h7",
};

export default function Trust() {
  return (
    <section aria-labelledby="trust-heading" className="border-t border-line bg-white">
      <Container className="section-compact">
        <Reveal>
          <h2 id="trust-heading" className="font-display text-h2 text-ink">{t.heading}</h2>
          <p className="mt-4 max-w-2xl text-body-lg text-ink/80">{t.body}</p>
          <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {t.items.map((x) => (
              <li key={x.key} className="max-md:grid max-md:grid-cols-[2.5rem_1fr] max-md:gap-x-4">
                <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-teal-deep max-md:row-span-2">
                  <path d={ICONS[x.key]} />
                </svg>
                <h3 className="font-display text-title text-ink md:mt-4">{x.name}</h3>
                <p className="mt-1.5 max-w-prose text-body text-ink/80">{x.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
