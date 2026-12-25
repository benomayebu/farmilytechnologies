export const hero = {
  audience: "For refrigerated food distributors",
  headline: "A chilled delivery is on hold. What happened?",
  subLine:
    "FARMILY helps refrigerated food distributors identify temperature problems in transit and share verifiable shipment records with buyers at delivery.",
  primaryCta: { label: "Look inside the truck", href: "/solution#inside" },
  secondaryCta: { label: "See the buyer's report", href: "/solution?role=buyer#demo" },
  status: "Interactive prototype using simulated shipment data.",
};

// People who already have sensors. Four questions, no claims about other
// loggers or about which sensors work with FARMILY.
export const sensors = {
  headline: "Already using temperature sensors?",
  body: "When a buyer questions a delivery, a temperature graph may leave important questions unanswered.",
  pairs: [
    { question: "Which shipment was monitored?", answer: "The sensor is linked to the shipment record." },
    { question: "What did it measure?", answer: "Sensor placement distinguishes cargo air from product temperature." },
    { question: "What information is missing?", answer: "Monitoring gaps remain visible.", link: { label: "What if readings arrive late?", href: "/solution#late-evidence" } },
    { question: "Can the buyer check the record?", answer: "The original sealed record can be checked for changes." },
  ],
  photo: { src: "/images/inside/closeup.webp", alt: "Illustration of a small temperature sensor fixed beside a pallet of chilled food.", note: "Illustration. The sensor shown is not a specific product." },
  placements: [
    { src: "/images/product/sensor-cargo.svg", label: "Cargo air", text: "The air around the goods" },
    { src: "/images/product/sensor-product.svg", label: "Product probe", text: "The goods themselves" },
  ],
} as const;

// The three views of the demo, previewed with the demo's own
// cards. Each opens the demo at that view.
export const perspectives = {
  eyebrow: "S2-DEMO / Chilled seafood / Simulated data",
  headline: "One delivery. Three perspectives.",
  sub: "This is the delivery on hold from the top of the page. Step into it as each team.",
  tablistLabel: "Preview a view of the shipment",
  roles: [
    {
      key: "loading",
      label: "Loading team",
      body: "Connect the right sensor to the right shipment. Record where it sits, even without a signal.",
      action: "Link the sensor",
      href: "/solution?role=loading#demo",
      photo: "/images/roles/loading.webp",
      quote: "The sensor is beside the pallet. It measures the surrounding air.",
      note: "Illustration. The sensor shown is not a specific product.",
    },
    {
      key: "distributor",
      label: "Distributor",
      body: "Identify and investigate temperature problems. Follow the air as it warms after a simulated power loss.",
      action: "Follow the shipment",
      href: "/solution?role=distributor#demo",
      photo: "/images/roles/distributor.webp",
      quote: "The air was above 5°C for 22 minutes. The highest reading was 9.4°C.",
      note: "Illustration. A fictional scene with models.",
    },
    {
      key: "buyer",
      label: "Buyer",
      body: "Review the evidence and understand what remains unknown about the held delivery.",
      action: "See the buyer's report",
      href: "/solution?role=buyer#demo",
      photo: "/images/roles/buyer.webp",
      quote: "We still need the receiving check. The temperature of the food is unknown.",
      note: "Illustration. A fictional scene with models.",
    },
  ],
} as const;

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
