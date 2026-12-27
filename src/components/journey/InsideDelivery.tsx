"use client";

import Image from "next/image";
import { STORY } from "@/lib/features";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Container from "@/components/ui/Container";
import { alts, labels, views } from "@/lib/content/journey";
import { PALLET, clampFrame, palletAngle, type View } from "@/lib/journey";
import SENSOR_AT from "@/lib/palletSensor.json";

/**
 * Chapters 2 and 3: inside the truck, then the sensor close-up, with an
 * optional pallet to turn. It never marks a demo step as done.
 *
 * The three pictures share one point, the sensor. Moving between them zooms
 * toward or away from it (transform and opacity only), so the photo, the
 * close-up and the model read as one object. Each picture loads only when
 * it is asked for, and the last good one stays up until the next is ready.
 */

type Layer = "photo" | "closeup" | "pallet";
const LAYER: Record<View, Layer> = { inside: "photo", sensor: "closeup", rotate: "pallet" };
const src = (i: number) => `/images/inside/pallet/${String(i).padStart(2, "0")}.webp`;

// How much bigger the sensor is in the close-up than in the other two.
const PHOTO_ZOOM = 3.9;
const MODEL_ZOOM = 3.7;
/** Zoom so the sensor at (--x, --y) lands in the middle, close-up size. */
const zoomedIn = (k: number) => ({
  transformOrigin: "calc(var(--x) * 1%) calc(var(--y) * 1%)",
  transform: `translate(calc((50 - var(--x)) * 1%), calc((50 - var(--y)) * 1%)) scale(${k})`,
});
/** The reverse, for the close-up: shrink it onto the sensor at (--x, --y). */
const shrunkOnto = (k: number) => ({
  transform: `translate(calc((var(--x) - 50) * 1%), calc((var(--y) - 50) * 1%)) scale(${1 / k})`,
});

const layerCls =
  "absolute inset-0 transition-[transform,opacity] duration-[420ms,220ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none";
const ring =
  "absolute left-[calc(var(--x)*1%)] top-[calc(var(--y)*1%)] size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_6px_rgb(9_38_56/0.45)] hover:border-mint";
const mainBtn =
  "inline-flex min-h-12 items-center rounded-(--btn-radius) bg-mint px-6 text-body font-medium text-ink transition-colors duration-150 hover:bg-paper";
const outlineBtn =
  "inline-flex min-h-12 items-center rounded-(--btn-radius) border border-paper/45 px-6 text-body font-medium text-paper transition-colors duration-150 hover:border-paper hover:bg-paper/10";
const quietBtn =
  "inline-flex min-h-11 items-center text-body font-medium text-paper underline decoration-paper/40 underline-offset-4 transition-colors duration-150 hover:decoration-paper";
const turnBtn =
  "inline-flex min-h-11 items-center rounded-(--btn-radius) border border-paper/45 px-4 text-small font-medium text-paper transition-colors duration-150 hover:border-paper aria-disabled:cursor-not-allowed aria-disabled:opacity-60";

export default function InsideDelivery({
  view,
  go,
}: {
  view: View;
  /** Show a view and put it in the address, so Back works. */
  go: (e: MouseEvent, view: View) => void;
}) {
  const [asked, setAsked] = useState({ closeup: false, pallet: false });
  const [ready, setReady] = useState({ closeup: false, pallet: false });
  const [angle, setAngle] = useState<number>(PALLET.start);
  const [frame, setFrame] = useState<number>(PALLET.start);
  const wanted = useRef<number>(PALLET.start);
  const warmed = useRef(false);
  const open = useRef(false);

  const goal = LAYER[view];
  if (goal !== "photo" && !asked[goal]) setAsked({ ...asked, [goal]: true });
  const shown: Layer =
    goal === "pallet" && !ready.pallet ? (ready.closeup ? "closeup" : "photo")
    : goal === "closeup" && !ready.closeup ? "photo"
    : goal;

  useEffect(() => {
    open.current = view === "rotate";
    return () => {
      open.current = false;
    };
  }, [view]);

  const load = useCallback(async (i: number) => {
    const img = new window.Image();
    img.src = src(i);
    await img.decode();
  }, []);

  /** The other angles, outward from the start, only once someone turns it. */
  const warm = useCallback(async () => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (warmed.current || saveData) return;
    warmed.current = true;
    for (let d = 1; d < PALLET.count; d++) {
      if (!open.current) {
        warmed.current = false;
        return;
      }
      const pair = [PALLET.start - d, PALLET.start + d].filter((i) => i === clampFrame(i));
      await Promise.allSettled(pair.map(load));
    }
  }, [load]);

  function turn(to: number) {
    const next = clampFrame(to);
    wanted.current = next;
    setAngle(next);
    load(next).then(
      () => {
        if (wanted.current === next) setFrame(next);
      },
      () => {}, // keep the last good picture
    );
    void warm();
  }

  const ask = (l: "closeup" | "pallet") => () => setAsked((a) => (a[l] ? a : { ...a, [l]: true }));
  const c = views[view];
  const [sx, sy] = SENSOR_AT[frame];
  // The phone's 4:3 box crops the sides of the wide pictures.
  const narrow = (x: number) => 50 + (x - 50) * (1672 / 941 / (4 / 3));
  const at = (x: number, y: number) => ({ "--wide": x, "--narrow": narrow(x), "--y": y }) as CSSProperties;
  const xVar = "[--x:var(--narrow)] lg:[--x:var(--wide)]";
  const modelAt = at(sx, sy);

  return (
    <Container className="pb-12 pt-6 lg:pb-20 lg:pt-12">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="order-last lg:order-first lg:min-h-[24rem] lg:pt-6">
          <p className="text-eyebrow font-semibold uppercase text-mint">{c.eyebrow} / Simulated shipment</p>
          <h2 id="inside-heading" tabIndex={-1} className="mt-3 font-display text-h1 outline-none">
            {c.heading}
          </h2>
          <p className="mt-4 max-w-md text-body-lg text-paper/85">{c.body}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
            {view === "inside" ? (
              <>
                <a href="#sensor" className={mainBtn} onClick={(e) => go(e, "sensor")} onPointerEnter={ask("closeup")}>
                  {labels.inspect}
                </a>
                {!STORY && <Link href="/" className={`${quietBtn} ml-2`}>{labels.dock}</Link>}
              </>
            ) : (
              <>
                <a href="?role=distributor#demo" className={mainBtn}>{labels.trip}</a>
                {view === "sensor" ? (
                  <>
                    <a href="#rotate" className={outlineBtn} onClick={(e) => go(e, "rotate")}>{labels.rotate}</a>
                    <a href="#inside" className={quietBtn} onClick={(e) => go(e, "inside")}>{labels.back}</a>
                  </>
                ) : (
                  <a href="#sensor" className={`${quietBtn} ml-2`} onClick={(e) => go(e, "sensor")}>{labels.closeup}</a>
                )}
              </>
            )}
          </div>
          <noscript>
            <p className="mt-6 max-w-md text-body text-paper/85">{labels.noscript}</p>
          </noscript>
        </div>

        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-soft lg:aspect-[1672/941]">
            {/* The photo keeps its right edge on phones, so its sensor moves
                from 73.6% to 64.8% across. */}
            <div
              inert={shown !== "photo"}
              className={`${layerCls} [--x:64.8] lg:[--x:73.6]`}
              style={{ "--y": 49, ...(shown === "photo" ? {} : zoomedIn(PHOTO_ZOOM)) } as CSSProperties}
            >
              <Image
                src="/images/inside/truck.webp"
                alt={alts.photo}
                fill
                sizes="(min-width: 1024px) 620px, 133vw"
                loading="eager"
                className="object-cover object-right"
              />
              <a
                href="#sensor"
                aria-label={labels.marker}
                className={ring}
                onClick={(e) => go(e, "sensor")}
                onPointerEnter={ask("closeup")}
              />
            </div>
            {asked.pallet && (
              <div
                inert={shown !== "pallet"}
                className={`${layerCls} ${xVar} ${shown === "photo" ? "opacity-0" : ""}`}
                style={{ ...modelAt, ...(shown === "pallet" ? {} : zoomedIn(MODEL_ZOOM)) }}
              >
                <Image
                  src={src(frame)}
                  alt={alts.pallet}
                  fill
                  unoptimized
                  loading="eager"
                  onLoad={() => setReady((r) => (r.pallet ? r : { ...r, pallet: true }))}
                  className="object-cover"
                />
                <a href="#sensor" aria-label={labels.hotspot} className={ring} onClick={(e) => go(e, "sensor")} />
              </div>
            )}
            {asked.closeup && (
              <div
                inert={shown !== "closeup"}
                className={`${layerCls} ${shown === "pallet" ? xVar : "[--x:64.8] lg:[--x:73.6]"} ${shown === "closeup" ? "" : "pointer-events-none opacity-0"}`}
                style={
                  shown === "closeup" ? undefined
                  : shown === "pallet" ? { ...modelAt, ...shrunkOnto(MODEL_ZOOM) }
                  : ({ "--y": 49, ...shrunkOnto(PHOTO_ZOOM) } as CSSProperties)
                }
              >
                <Image
                  src="/images/inside/closeup.webp"
                  alt={alts.closeup}
                  fill
                  unoptimized
                  loading="eager"
                  onLoad={() => setReady((r) => ({ ...r, closeup: true }))}
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {shown === "pallet" && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" className={turnBtn} aria-disabled={angle === 0} onClick={() => turn(angle - 1)}>
                {labels.left}
              </button>
              <button type="button" className={turnBtn} aria-disabled={angle === PALLET.count - 1} onClick={() => turn(angle + 1)}>
                {labels.right}
              </button>
              <button type="button" className={turnBtn} aria-disabled={angle === PALLET.start} onClick={() => turn(PALLET.start)}>
                {labels.reset}
              </button>
              <input
                type="range"
                min={0}
                max={PALLET.count - 1}
                value={angle}
                onChange={(e) => turn(Number(e.target.value))}
                aria-label={labels.angle}
                aria-valuetext={labels.degrees(palletAngle(angle))}
                className="h-11 min-w-32 flex-1 accent-mint max-sm:basis-full"
              />
            </div>
          )}
          <figcaption className="mt-3 text-small text-paper/75">
            {shown === "pallet" ? labels.modelNote : labels.photoNote}
          </figcaption>
        </figure>
      </div>
    </Container>
  );
}
