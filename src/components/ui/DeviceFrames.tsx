import type { ReactNode } from "react";

/**
 * Laptop and phone outlines drawn in CSS, so a screenshot reads as a real
 * screen. They are decoration only: the screenshot inside keeps its own alt
 * text, and every part of the frame is hidden from screen readers.
 */

export function LaptopFrame({ children }: { children: ReactNode }) {
  return (
    <div className="w-full">
      {/* Lid: dark bezel with a camera dot */}
      <div className="relative mx-auto w-[90%] rounded-t-[1.1rem] bg-neutral-900 px-[2%] pb-[2%] pt-[3.2%] shadow-2xl shadow-ink/25 ring-1 ring-neutral-700">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[1.2%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-neutral-600"
        />
        <div className="overflow-hidden rounded-[0.35rem] bg-paper">{children}</div>
      </div>
      {/* Base: the deck, with the thumb notch in the middle */}
      <div
        aria-hidden="true"
        className="relative h-3 w-full rounded-b-2xl bg-gradient-to-b from-neutral-300 to-neutral-400 shadow-lg shadow-ink/15 sm:h-4"
      >
        <span className="absolute left-1/2 top-0 h-1.5 w-[14%] -translate-x-1/2 rounded-b-md bg-neutral-400/80" />
      </div>
    </div>
  );
}

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative rounded-[2.75rem] bg-neutral-900 p-[3.5%] shadow-2xl shadow-ink/25 ring-1 ring-neutral-700">
      {/* Side buttons */}
      <span aria-hidden="true" className="absolute -left-[3px] top-[18%] h-[6%] w-[3px] rounded-l bg-neutral-700" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[26%] h-[6%] w-[3px] rounded-l bg-neutral-700" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[22%] h-[9%] w-[3px] rounded-r bg-neutral-700" />

      <div className="overflow-hidden rounded-[2.25rem] bg-paper">
        {/* Status bar with the Dynamic Island cutout */}
        <div aria-hidden="true" className="relative flex h-9 items-center justify-between px-6 text-[0.7rem] font-semibold text-ink">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-[1.4rem] w-[32%] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 18 12" className="h-2.5 w-auto" fill="currentColor">
              <rect x="0" y="8" width="3" height="4" rx="0.8" />
              <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
              <rect x="10" y="3" width="3" height="9" rx="0.8" />
              <rect x="15" y="0" width="3" height="12" rx="0.8" />
            </svg>
            <svg viewBox="0 0 26 12" className="h-2.5 w-auto" fill="none" stroke="currentColor">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3" strokeOpacity={0.5} />
              <rect x="2.5" y="2.5" width="15" height="7" rx="1.5" fill="currentColor" stroke="none" />
              <path d="M24.5 4v4" strokeLinecap="round" strokeOpacity={0.5} />
            </svg>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** A small card that floats off the edge of a laptop screen. */
export function FloatingCard({
  tone,
  label,
  value,
  className = "",
}: {
  tone: "alert" | "ok" | "neutral";
  label: string;
  value: string;
  className?: string;
}) {
  const dot = tone === "alert" ? "bg-alert-mark" : tone === "ok" ? "bg-teal" : "bg-ink/40";
  return (
    <div
      aria-hidden="true"
      className={`absolute z-10 hidden rounded-xl border border-line bg-paper px-4 py-3 shadow-xl shadow-ink/15 lg:block ${className}`}
    >
      <p className="flex items-center gap-2 text-xs text-ink/70">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {label}
      </p>
      <p className="mt-1 font-display text-lg leading-tight text-ink">{value}</p>
    </div>
  );
}
