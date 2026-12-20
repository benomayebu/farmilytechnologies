export const hero = {
  audience: "For refrigerated food distributors",
  headline: "A chilled delivery is on hold. What happened?",
  subLine:
    "See how a distributor could show a buyer which load was affected, where the sensor was placed and how long it was above the agreed limit.",
  primaryCta: { label: "Try a simulated shipment", href: "/solution#demo" },
  secondaryCta: { label: "Tell us about a delivery", href: "/contact" },
  status: "Working demo with simulated data. Our first real-sensor trial is still ahead.",
};

// The four steps of one delivery, shown on the S2-DEMO trip. Each card has
// one action, one detail from the demo, and one sentence.
export const journey = {
  headline: "Follow one refrigerated delivery.",
  body: "One simulated chilled seafood shipment, S2-DEMO, from dispatch to delivery. The full demo lets you try each step.",
  steps: [
    {
      key: "link",
      title: "Link a sensor",
      body: "At dispatch, link the sensor travelling with the load to its shipment record.",
    },
    {
      key: "monitor",
      title: "Monitor the trip",
      body: "The operations team sees readings as they arrive, checked against the shipment's agreed limit.",
    },
    {
      key: "warn",
      title: "Review a warning",
      body: "In the simulated trip, the warning arrived while the temperature was still rising.",
    },
    {
      key: "report",
      title: "Share the delivery report",
      body: "At delivery, the buyer can review what the sensor recorded, alongside their own receiving checks.",
    },
  ],
} as const;

export const demoTeaser = {
  eyebrow: "Simulated demo",
  headline: "See what happens when refrigeration fails.",
  body: "Take one chilled seafood shipment, cut the reefer power, and follow it to the sealed report. Four short steps, no sign-up.",
  cta: { label: "Try a simulated shipment", href: "/solution#demo" },
};

export const closingCta = {
  line: "Built and tested with simulated data. We're looking for our first pilot partners.",
  cta: "Discuss a pilot",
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
