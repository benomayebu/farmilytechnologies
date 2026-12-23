"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import HowItWorksDemo from "@/components/how-it-works/Demo";
import InsideDelivery from "@/components/journey/InsideDelivery";
import JourneyNav from "@/components/journey/JourneyNav";
import { chapterOfRole, viewOf, type Chapter, type View } from "@/lib/journey";
import type { Role } from "@/lib/demoState";

/**
 * The shipment from inside the truck to the buyer's report, under one
 * chapter bar that stays in view. The truck views and the demo keep their
 * own state; this only knows which one the visitor is looking at.
 */
export default function Journey() {
  const [view, setView] = useState<View>("inside");
  const [role, setRole] = useState<Role>("loading");
  const [inDemo, setInDemo] = useState(false);
  const inside = useRef<HTMLElement>(null);
  const moveFocus = useRef(false);

  // Direct links, reload, Back and Forward all read the address.
  useEffect(() => {
    const sync = () => {
      const next = viewOf(window.location.hash);
      if (!next) return;
      setView(next);
      inside.current?.scrollIntoView({ block: "start", behavior: "instant" });
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  // The bar follows the section on screen: the demo counts once its top
  // passes the middle of the window.
  useEffect(() => {
    const demo = document.getElementById("demo");
    if (!demo) return;
    const seen = new IntersectionObserver(([e]) => setInDemo(e.isIntersecting || e.boundingClientRect.bottom < 0), {
      rootMargin: "0px 0px -50% 0px",
    });
    seen.observe(demo);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    document.getElementById("inside-heading")?.focus({ preventScroll: true });
  }, [view]);

  const go = useCallback((e: MouseEvent, next: View) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const url = `${window.location.pathname}#${next}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== url) history.pushState(null, "", url);
    moveFocus.current = true;
    setView(next);
    const top = inside.current?.getBoundingClientRect().top ?? 0;
    // Bring the picture back into view if it has scrolled off.
    if (top < 100 || top > window.innerHeight * 0.5) inside.current?.scrollIntoView({ block: "start" });
  }, []);

  const current: Chapter = inDemo ? chapterOfRole(role) : view === "inside" ? "inside" : "sensor";

  return (
    <div className="bg-ink">
      <JourneyNav
        page="/solution"
        current={current}
        onChoose={(e, chapter) => {
          if (chapter === "inside" || chapter === "sensor") go(e, chapter);
        }}
        className="sticky top-20 z-40 [@media(max-height:480px)]:static"
      />
      <section ref={inside} id="inside" aria-labelledby="inside-heading" className="scroll-mt-32 text-paper">
        <span id="sensor" aria-hidden="true" />
        <span id="rotate" aria-hidden="true" />
        <InsideDelivery view={view} go={go} />
      </section>
      <HowItWorksDemo onRole={setRole} />
    </div>
  );
}
