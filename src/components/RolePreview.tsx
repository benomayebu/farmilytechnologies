"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { BuyerCard, LoadingRecordCard, TimelineCard } from "@/components/how-it-works/DemoCards";
import { perspectives } from "@/lib/content/home";
import { nextTab } from "@/lib/demoState";

/**
 * Home page preview of the demo's three views. It shows the demo's own
 * cards, not a second copy of the simulator, and each view links into the
 * full demo at that point. Tabs follow the W3C pattern.
 */
export default function RolePreview() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const roles = perspectives.roles;
  const role = roles[active];

  function select(i: number) {
    setActive(i);
    tabs.current[i]?.focus();
  }

  return (
    <div className="mt-10">
      <div role="tablist" aria-label={perspectives.tablistLabel} className="flex flex-wrap gap-2">
        {roles.map((r, i) => (
          <button
            key={r.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`preview-tab-${r.key}`}
            aria-selected={i === active}
            aria-controls="preview-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              const n = nextTab(e.key, i, roles.length);
              if (n === null) return;
              e.preventDefault();
              select(n);
            }}
            className={`min-h-11 rounded-full px-5 py-2.5 text-body font-medium transition-colors duration-[140ms] ${
              i === active ? "bg-teal-deep text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink/40"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div
        id="preview-panel"
        role="tabpanel"
        aria-labelledby={`preview-tab-${role.key}`}
        key={role.key}
        className="animate-step-in mt-8 grid items-start gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14"
        style={{ "--step-enter-x": "6px" } as CSSProperties}
      >
        <div>
          <p className="font-display text-h3 text-ink">{role.label}</p>
          <p className="mt-3 max-w-md text-body-lg text-ink/75">{role.body}</p>
          <Link
            href={role.href}
            className="group mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-xl bg-teal-deep px-6 py-3 text-body font-semibold text-white transition-[background-color,transform] duration-[140ms] ease-out hover:bg-ink active:scale-[0.98]"
          >
            {role.action}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        {role.key === "loading" && <LoadingRecordCard linked connection="online" />}
        {role.key === "distributor" && <TimelineCard />}
        {role.key === "buyer" && <BuyerCard />}
      </div>
    </div>
  );
}
