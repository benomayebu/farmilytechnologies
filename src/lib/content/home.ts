export const hero = {
  audience: "For refrigerated food importers and distributors",
  headline: "Know when a refrigerated shipment gets too warm.",
  subLine:
    "FARMILY helps you spot temperature problems in transit and share a verifiable temperature record with your buyer at delivery.",
  primaryCta: { label: "Try a simulated shipment", href: "/solution#demo" },
  secondaryCta: { label: "Discuss a pilot", href: "/contact" },
  status:
    "Working prototype tested with simulated sensor data. We're preparing for our first real-sensor pilot.",
};

export const pillars = [
  {
    key: "sense",
    name: "Sense",
    description:
      "Links sensor readings to a specific shipment, so every reading belongs to a load. Tested with simulated sensors so far.",
  },
  {
    key: "detect",
    name: "Detect",
    description:
      "Flags when readings go outside the shipment's limit or stop arriving, and warns while the temperature is still rising.",
  },
  {
    key: "prove",
    name: "Prove",
    description:
      "Shares a sealed record that shows what was recorded, and whether the record has changed since it was sealed.",
  },
] as const;

export const videoSection = {
  eyebrow: "How it works",
  headline: "One shipment, from dock to proof.",
  body: "A sensor goes in with the cargo. FARMILY watches the whole route, catches problems early, and hands over a record anyone downstream can check.",
};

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
