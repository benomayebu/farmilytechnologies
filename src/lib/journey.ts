/**
 * The five chapters of the shipment, in order. One list, so Home and How it
 * works always show the same steps with the same links. No imports, so
 * `npm test` can check it without a browser.
 */
export const CHAPTERS = [
  { key: "dock", label: "Dock", href: "/" },
  { key: "inside", label: "Inside", href: "/solution#inside" },
  { key: "sensor", label: "Sensor", href: "/solution#sensor" },
  { key: "trip", label: "Trip", href: "/solution?role=distributor#demo" },
  { key: "buyer", label: "Buyer", href: "/solution?role=buyer#demo" },
] as const;
export type Chapter = (typeof CHAPTERS)[number]["key"];

/** What the truck section shows. "rotate" is an optional look at the sensor. */
export type View = "inside" | "sensor" | "rotate";
const VIEWS: Record<string, View> = { "#inside": "inside", "#sensor": "sensor", "#rotate": "rotate" };

/** The view an address asks for, or null when it isn't about the truck. */
export function viewOf(hash: string): View | null {
  return VIEWS[hash] ?? null;
}

/** The chapter for the demo's role. Linking the sensor belongs to Sensor. */
export function chapterOfRole(role: "loading" | "distributor" | "buyer"): Chapter {
  return role === "buyer" ? "buyer" : role === "distributor" ? "trip" : "sensor";
}

/** 21 stills of the pallet, one every 5 degrees. */
export const PALLET = { first: -60, step: 5, count: 21, start: 7 } as const;
export const palletAngle = (i: number) => PALLET.first + PALLET.step * i;
export const clampFrame = (i: number) => Math.min(PALLET.count - 1, Math.max(0, i));
