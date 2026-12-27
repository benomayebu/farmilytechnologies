import Link from "next/link";
import type { MouseEvent } from "react";
import Container from "@/components/ui/Container";
import { labels } from "@/lib/content/journey";
import { CHAPTERS as ALL, type Chapter } from "@/lib/journey";
import { STORY } from "@/lib/features";

// The dock was the earlier Home. The redesign opens with another shipment.
const CHAPTERS = STORY ? ALL.filter((c) => c.key !== "dock") : ALL;

/**
 * Dock, Inside, Sensor, Trip, Buyer. The same bar on Home and How it works,
 * so visitors can tell where they are and jump to any chapter. Chapters on
 * this page are plain anchors, which the journey and the demo handle; Next's
 * Link takes the visitor to the other page.
 */
export default function JourneyNav({
  page,
  current,
  onChoose,
  className = "",
}: {
  page: "/" | "/solution";
  current: Chapter;
  onChoose?: (e: MouseEvent, chapter: Chapter) => void;
  className?: string;
}) {
  const at = CHAPTERS.findIndex((c) => c.key === current);
  return (
    <nav aria-label={labels.nav} className={`border-y border-paper/15 bg-ink text-paper ${className}`}>
      <Container className="max-sm:px-3">
        <ol className="flex sm:flex-wrap sm:gap-2">
          {CHAPTERS.map((c, i) => {
            const Tag = c.href.split(/[?#]/)[0] === page ? "a" : Link;
            return (
            <li key={c.key} className="flex-1 sm:flex-none">
              <Tag
                href={c.href}
                aria-current={i === at ? "step" : undefined}
                onClick={onChoose && ((e) => onChoose(e, c.key))}
                className={`flex min-h-12 items-center justify-center gap-2 border-b-2 px-1 text-small font-medium transition-colors duration-150 hover:text-paper sm:px-4 ${
                  i === at ? "border-mint text-mint" : "border-transparent text-paper/80"
                }`}
              >
                <span aria-hidden="true" className="tabular-nums opacity-80 max-sm:hidden">{i + 1}</span>
                {c.label}
              </Tag>
            </li>
            );
          })}
        </ol>
      </Container>
    </nav>
  );
}
