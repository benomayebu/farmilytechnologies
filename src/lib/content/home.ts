export const hero = {
  headline: "Prove your cold chain stayed cold.",
  subLine:
    "Track temperatures during refrigerated shipments, get warned about breaches, and share a verifiable record after delivery. Built for food importers and distributors.",
  primaryCta: { label: "Try a simulated shipment", href: "/solution#demo" },
  secondaryCta: { label: "Talk to us about piloting", href: "/contact" },
  status:
    "Working prototype tested with simulated sensor data. We're preparing for our first real-sensor pilot.",
};

export const pillars = [
  {
    key: "sense",
    name: "Sense",
    description:
      "Reads temperature, location and handling events from shipment sensors. Tested with simulated sensors so far.",
  },
  {
    key: "detect",
    name: "Detect",
    description:
      "Smart rules and early warnings flag problems before they become a rejected shipment.",
  },
  {
    key: "prove",
    name: "Prove",
    description:
      "Reports built from sealed records. Each record is hash-chained and signed, so anyone can check the report offline.",
  },
] as const;

export const videoSection = {
  eyebrow: "How it works",
  headline: "One shipment, from dock to proof.",
  body: "A sensor goes in with the cargo. FARMILY watches the whole route, catches problems early, and hands over a record anyone downstream can trust.",
};

export const demoTeaser = {
  eyebrow: "Try it yourself",
  headline: "Break a shipment on purpose.",
  body: "Step through one simulated trip. Cut the power, watch the early warning, and see the sealed report at the end.",
  cta: { label: "Try the demo", href: "/solution#demo" },
};

export const closingCta = {
  line: "Built and tested with simulated data. We're looking for our first pilot partners.",
  cta: "Talk to us about piloting",
};

// Hero report card. Every number is worked out from the shared S2-DEMO
// readings in src/lib/demoShipment.ts. Always labelled as simulated.
export const heroReport = {
  title: "Sealed shipment report",
  lot: "Example trip · Lot S2-DEMO · Chilled seafood",
  simulatedLabel: "Simulated data",
  chartLabel: "Temperature over 2 hours",
  limitLabel: (limit: string) => `Example limit ${limit}`,
  excursionNote: (powerMinutes: number, peak: string) =>
    `Reefer power lost for ${powerMinutes} minutes. Peak ${peak}.`,
  statLabels: { peak: "Peak", above: "Above limit", within: "Within limit" },
  temperatureOutcome: {
    label: "Temperature outcome",
    value: "Temperature breach recorded",
    detail: (minutes: number, limit: string) => `${minutes} min above the ${limit} example limit`,
  },
  integrity: {
    label: "Record integrity",
    value: "Record unchanged since sealing",
    detail: "The integrity check ran and passed.",
  },
} as const;
