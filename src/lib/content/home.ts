export const hero = {
  audience: "For refrigerated food distributors",
  headline: "A chilled delivery is on hold. What happened?",
  subLine:
    "See how a distributor could show a buyer which load was affected, where the sensor was placed and how long it was above the agreed limit.",
  primaryCta: { label: "Try a simulated shipment", href: "/solution#demo" },
  secondaryCta: { label: "Tell us about a delivery", href: "/contact" },
  status: "Working demo with simulated data. Our first real-sensor trial is still ahead.",
};

// Three tasks on one delivery, S2-DEMO. Each has one picture, a short
// heading and one sentence. The demo splits transit into two steps, so it
// has four.
export const journey = {
  eyebrow: "One simulated shipment / S2-DEMO",
  headline: "Follow one delivery from loading to review.",
  steps: [
    {
      key: "dispatch",
      title: "Dispatch",
      body: "Match a sensor to the load. Record where the loader placed it.",
      image: "/images/backgrounds/about-approach-logger.webp",
      position: "left center",
      alt: "Gloved hands fixing a small sensor to the side of a chilled container.",
    },
    {
      key: "transit",
      title: "In transit",
      body: "The air warms up. Dispatch sees a warning before the example limit is crossed.",
      image: "/images/backgrounds/solution-reefer-trailer.webp",
      position: "right center",
      alt: "An open refrigerated trailer at a loading bay, stacked with crates of produce.",
    },
    {
      key: "receiving",
      title: "Receiving",
      body: "The buyer checks what was measured and asks for the missing reading.",
      image: "/images/backgrounds/about-crate-handover.webp",
      position: "right center",
      alt: "A crate of fresh greens being handed over.",
    },
  ],
  demoNote:
    "In the demo, transit is split into the temperature rise and the warning, so it has four short steps.",
  cta: { label: "Try a simulated shipment", href: "/solution#demo" },
} as const;

// Screen 3: people who already have a logger. No compatibility claims.
export const existingLogger = {
  headline: "Already using a temperature logger?",
  body: "We're exploring how to use the records you already have. We'd like to see what your current report answers and what your buyer asks for next.",
  cta: { label: "Show us your current report", href: "/contact" },
};

// Screen 4: the closing invitation. Both actions go to the contact form.
export const closingCta = {
  headline: "Walk us through a delivery.",
  body: "We're speaking to people who send and receive chilled food. What did you have to check the last time a delivery was questioned?",
  primary: { label: "Share your experience", href: "/contact" },
  secondary: { label: "Discuss a pilot", href: "/contact" },
};

// Hero report card. Every number is worked out from the shared S2-DEMO
// readings in src/lib/demoShipment.ts. Always labelled as simulated. It shows
// air temperature beside the pallet, never the food's own temperature.
export const heroReport = {
  lot: (id: string, cargo: string) => `${id} / ${cargo}`,
  simulatedLabel: "Simulated",
  title: "Delivery on hold",
  chartLabel: "Air temperature beside the pallet",
  limitLabel: (limit: string) => `${limit} example limit`,
  axis: ["Start", "1 hour", "2 hours"],
  rows: {
    above: (limit: string) => `Time above ${limit}`,
    aboveValue: (minutes: number) => `${minutes} minutes`,
    location: "Sensor location",
    locationValue: "Air beside pallet",
  },
  missing: "Product temperature unknown",
  // What was measured, and what is still missing. No integrity or
  // "verified" claim: the website cannot prove one.
  airOutcome: {
    label: (limit: string) => `Air above the ${limit} example limit`,
    value: (minutes: number) => `${minutes} minutes`,
    within: "Air stayed within the example limit",
  },
  productReading: {
    label: "Product temperature",
    value: "Unknown",
    detail: "No product probe reading is attached.",
  },
} as const;
