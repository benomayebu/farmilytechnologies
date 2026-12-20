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

// Captions and alert copy for the two hero cards. The alert keeps the
// projection out: the demo explains it, and "in about 14 minutes" next to
// "4 minutes before" read like a contradiction.
export const heroCards = {
  alertCaption: "During transit · Distributor warning",
  reportCaption: "At delivery · Buyer report",
  alertBody: "Temperature is rising. Check the refrigeration unit.",
  alertLead: (minutes: number) =>
    `In this simulation, the warning arrived ${minutes} minutes before the example limit was crossed.`,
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
