import { SHIPMENT } from "@/lib/demoShipment";
import type { View } from "@/lib/journey";

// Copy for the Inside and Sensor chapters. The sensor's ID comes from the
// shipment. The Trip and Buyer copy stays in howItWorksDemo.ts.
const sensor = {
  eyebrow: "The sensor",
  heading: "The air beside the pallet.",
  body: "The sensor is outside the cartons. It measures the air here. We still don't know how warm the seafood got.",
};

export const views: Record<View, typeof sensor> = {
  inside: {
    eyebrow: "Loading team",
    heading: "What did this sensor measure?",
    body: `The loading team linked ${SHIPMENT.sensor} to this shipment. Find the sensor on the strap beside the cartons.`,
  },
  sensor,
  rotate: sensor,
};

export const labels = {
  nav: "Shipment chapters",
  inspect: "Inspect the sensor",
  marker: "Inspect the sensor on the strap",
  hotspot: "Show the sensor close-up",
  dock: "Back to dock",
  trip: "Review the trip",
  rotate: "Rotate the pallet",
  back: "Back inside",
  closeup: "Back to the close-up",
  left: "Rotate left",
  right: "Rotate right",
  reset: "Reset view",
  angle: "Viewing angle of the pallet",
  degrees: (d: number) => `${d} degrees`,
  photoNote: "Illustration. The equipment is fictional.",
  modelNote: "Illustration. 21 still pictures of a model, based on the photo.",
  noscript:
    "The sensor sits on a strap outside the cartons, so it measured the air beside the pallet. The product temperature is unknown.",
};

export const alts = {
  photo: "Inside a refrigerated truck: white insulated cartons on a pallet, with a small sensor where two teal straps cross.",
  closeup: "Close-up of the sensor where two straps cross, on the outside of a carton.",
  pallet: "The same cartons on a pallet, seen from another angle. The sensor is on a strap on the outside.",
};
