"use client";

import { useState, type ReactNode } from "react";
import { questions } from "@/lib/content/story";
import { formatTemp } from "@/lib/demoShipment";
import { KINGFISH as K, KINGFISH_PEAKS as P, formatTime } from "@/lib/designShipments";

const t = questions.transit;
const SPOTS = [
  { key: "air", left: "47%", top: "31%", ...t.air(K.sensors.air.id, formatTemp(P.air.temp), formatTime(P.air.at)) },
  { key: "probe", left: "72.5%", top: "37%", ...t.probe(K.sensors.probe.id, formatTemp(P.probe.temp), formatTime(P.probe.at)) },
] as const;

/** The two sensors of SIM-1060, where each one sits. Tap a sensor or its name;
 *  no dragging. The explanation is under the drawing from the start. */
export default function SensorSpots({ children, note, className = "" }: { children: ReactNode; note: string; className?: string }) {
  const [at, setAt] = useState(0);
  return (
    <div className={className}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#dfe9ee]">
        <svg viewBox="0 0 320 200" role="img" aria-label={t.drawing} className="h-full w-full">
          <path d="M0 172h320v28H0z" fill="#c3d0d8" />
          <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
            <path d="M20 36h268v124H20z" fill="#fff" />
            <path d="M30 46h248v104H30z" fill="#eaf3f5" strokeWidth="1.5" />
            <path d="M30 50h26v24H30z" fill="#fff" strokeWidth="1.5" />
            <path d="M36 57h14M36 62h14M36 67h14" strokeWidth="1.5" />
            <path d="M8 160h296" strokeWidth="4" />
            <circle cx="222" cy="170" r="14" fill="#fff" /><circle cx="258" cy="170" r="14" fill="#fff" /><circle cx="60" cy="170" r="9" fill="#fff" />
          </g>
          <g fill="#fff" stroke="var(--ink)" strokeWidth="1.8">
            {[84, 144, 204].map((bx) => <rect key={bx} x={bx} y="118" width="56" height="30" rx="2" />)}
            <rect x="84" y="86" width="56" height="30" rx="2" /><rect x="144" y="86" width="56" height="30" rx="2" />
            <path d="M204 92v24h56V92" />
            <path d="M213 107c9-10 25-10 33 0l8-6v12l-8-6c-8 10-24 10-33 0Z" fill="#9db6c6" strokeWidth="1.5" />
          </g>
          <path d="M150 46v12" stroke="var(--ink)" strokeWidth="2" />
          <path d="M232 106V80" stroke="var(--teal-deep)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        {SPOTS.map((s, i) => (
          <button
            key={s.key}
            type="button"
            aria-label={s.label}
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            style={{ left: s.left, top: s.top }}
            className="group absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          >
            <span
              className={`keep-colour h-6 w-6 rounded-full border-[3px] border-white transition-transform duration-150 ease-out group-hover:scale-110 motion-reduce:transition-none ${
                i ? "bg-teal-deep" : "bg-wheat-deep"
              } ${i === at ? "scale-125 ring-2 ring-ink group-hover:scale-125" : "ring-1 ring-ink/40"}`}
            />
          </button>
        ))}
      </div>
      <div>
        {children}
        <div role="group" aria-label={t.choose} className="needs-js mt-4 grid grid-cols-2 gap-1 rounded-xl bg-ink/[0.08] p-1">
          {SPOTS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-body font-semibold ${i === at ? "bg-white text-ink shadow-sm ring-1 ring-ink/15" : "text-ink/80 hover:text-ink"}`}
            >
              <span aria-hidden="true" className={`keep-colour h-2.5 w-2.5 shrink-0 rounded-full ${i ? "bg-teal-deep" : "bg-wheat-deep"}`} />
              {s.label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="mt-3 text-body text-ink/80 sm:min-h-[4.8rem]">
          {SPOTS.map((s, i) => <p key={s.key} className={`version ${i === at ? "" : "hidden"}`}>{s.text}</p>)}
        </div>
        <p className="mt-3 border-t border-line pt-3 text-body text-ink/80">{note}</p>
      </div>
    </div>
  );
}
