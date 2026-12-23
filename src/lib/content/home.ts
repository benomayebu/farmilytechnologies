export const hero = {
  audience: "Cold-chain monitoring and reporting software",
  headline: "A chilled delivery is on hold. What happened?",
  subLine:
    "FARMILY helps food distributors and buyers understand what happened during a delivery, using temperature readings, sensor location and shipment records.",
  primaryCta: { label: "Look inside the truck", href: "/solution#inside" },
  secondaryCta: { label: "See the buyer's report", href: "/solution?role=buyer#demo" },
  status: "Working demo with simulated data. Our first real-sensor trial is still ahead.",
};

// Screen 2: people who already have sensors. Paired questions, no claims
// about other loggers.
export const sensors = {
  headline: "Already using temperature sensors?",
  body: "If a buyer questions a delivery, the temperature graph is only one part of the conversation.",
  pairs: [
    { question: "Which shipment?", answer: "The loading record connects the device to the batch." },
    { question: "What got warm?", answer: "The sensor position tells you whether it measured air or the product." },
    { question: "What's missing?", answer: "In this example the buyer still needs a receiving temperature check." },
  ],
} as const;

// Screen 3: the three views of the demo, previewed with the demo's own
// cards. Each opens the demo at that view.
export const perspectives = {
  eyebrow: "S2-DEMO / Simulated data",
  headline: "One delivery. Three perspectives.",
  tablistLabel: "Preview a view of the shipment",
  roles: [
    {
      key: "loading",
      label: "Loading team",
      body: "Link the sensor to the shipment and record where it sits, even without signal.",
      action: "Link the sensor",
      href: "/solution?role=loading#demo",
      photo: "/images/roles/loading.webp",
      quote: "The sensor is beside the pallet. It measures the surrounding air.",
      note: "Illustration. The sensor shown is not a specific product.",
    },
    {
      key: "distributor",
      label: "Distributor",
      body: "Watch the air warm up after a simulated power loss, and see when the warning came.",
      action: "Follow the shipment",
      href: "/solution?role=distributor#demo",
      photo: "/images/roles/distributor.webp",
      quote: "The air was above 5°C for 22 minutes. The highest reading was 9.4°C.",
      note: "Illustration. A fictional scene with models.",
    },
    {
      key: "buyer",
      label: "Buyer",
      body: "See what the record shows about the held delivery, and what is still unknown.",
      action: "See the buyer's report",
      href: "/solution?role=buyer#demo",
      photo: "/images/roles/buyer.webp",
      quote: "We still need the receiving check. The temperature of the food is unknown.",
      note: "Illustration. A fictional scene with models.",
    },
  ],
} as const;

// Screen 4: what we're testing. Simulated results, the first device trial
// and the business benefit are kept apart.
export const testing = {
  headline: "What we're testing",
  question: "Can a buyer get enough evidence to review a flagged delivery sooner, with fewer follow-up questions?",
  items: [
    { title: "Tested in simulation", body: "The demo's readings, warning and report come from our simulator. They show how the pieces fit, not how a real trip behaves." },
    { title: "Next: a first device trial", body: "We're preparing a trial with a real sensor. It hasn't started yet." },
    { title: "Not yet shown", body: "Whether this saves buyers time or questions. That's what the trial and our conversations are for." },
  ],
  examples: "Seafood is just the example. We're also interested in dairy, produce and poultry.",
  cta: { label: "Read about our research", href: "/research" },
} as const;

// Screen 5: the closing invitation. One action.
export const closingCta = {
  headline: "What happened the last time a delivery was held?",
  body: "We're speaking to people who send, transport and receive chilled food. Tell us how the conversation went and what you had to check. Please don't send confidential documents.",
  primary: { label: "Talk through your reporting process", href: "/contact" },
};

// The hero's one line of evidence. The peak comes from the shipment.
export const heroFacts = (peak: string) => ["Simulated shipment", `Peak cargo air ${peak}`, "Product temperature unknown"];

// Report card for the earlier hero (see src/lib/features.ts). Every number is worked out from the shared S2-DEMO
// readings in src/lib/demoShipment.ts. Always labelled as simulated. It shows
// air temperature beside the pallet, never the food's own temperature.
export const heroReport = {
  lot: (id: string, cargo: string) => `${id} / ${cargo}`,
  simulatedLabel: "Simulated",
  title: "Delivery on hold",
  chartLabel: "Air temperature beside the pallet",
  limitLabel: (limit: string) => `${limit} example limit`,
  axis: ["Start", "1 hour", "2 hours"],
  subtitle: "Simulated report · Air beside the pallet",
  stats: {
    peak: "Peak air reading",
    above: "Above the limit",
    aboveValue: (minutes: number) => `${minutes} min`,
  },
  missing: "Product temperature unknown",
} as const;
