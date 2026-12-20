export const intro = {
  eyebrow: "How it works",
  headline: "What did the sensor actually measure?",
  sub: "A sensor beside a pallet measures the air around the load. A probe reading measures the inside of the food. The example below keeps the two apart, so a buyer can see what was measured and what is still missing.",
  start: { label: "Start at loading", href: "#demo" },
  review: { label: "See the buyer report", href: "#buyer-report" },
};

/**
 * Real screens from a FARMILY development build, captured from a local run on
 * simulated trips. Test labels (lot codes, account names) were swapped for
 * plain demo names; every reading, status and banner is as the app shows it.
 */
export const appScreens = {
  headline: "Other simulated examples",
  sub: "Screens from a development build of FARMILY, running other trips from our simulator. They are separate examples, not S2-DEMO.",
  caption: "Screen from a FARMILY development build. Simulated data.",
  items: [
    {
      key: "shipments",
      title: "Every lot in one list.",
      lot: "Nine simulated lots",
      body: "Status, lane and the last 24 hours of readings for each shipment. Flagged lots stand out.",
      image: "/images/app/shipments.png",
      width: 1600,
      height: 1075,
      alt: "FARMILY shipments list showing nine simulated lots. Two are flagged, the rest are on track, draft or delivered.",
    },
    {
      key: "lot",
      title: "One lot's temperature line.",
      lot: "DEMO-4521 · Chilled lobster",
      body: "The readings, the limit and events like a power loss, on one screen.",
      image: "/images/app/lot.png",
      width: 1600,
      height: 1075,
      alt: "A flagged simulated lot, DEMO-4521, chilled lobster. The chart shows the temperature rising to 9.4 °C after a power loss, then recovering.",
    },
    {
      key: "alert",
      title: "A prototype alert page for a phone.",
      lot: "DEMO-4530 · Chilled lamb",
      body: "A test screen only. Alerts don't reach anyone yet, and how they would be sent is not decided.",
      image: "/images/app/alert-phone.png",
      width: 780,
      height: 1688,
      alt: "A prototype alert page on a phone for a simulated lot, DEMO-4530, chilled lamb: peak 9.4 °C against a 5 °C limit.",
      phone: true,
    },
  ],
} as const;

/**
 * Where FARMILY stands. Only list what the website itself can show, or plain
 * plans. Update this every time a milestone is finished.
 */
export const status = {
  eyebrow: "Where things stand",
  headline: "What exists, and what's next.",
  note: "FARMILY is a working prototype tested with simulated data. There are no customers and no real-sensor trial yet.",
  groups: [
    {
      key: "built",
      label: "Built, with simulated data",
      items: ["This demo and the simulator behind it", "Rules that flag a rising temperature", "Prototype app screens"],
    },
    {
      key: "progress",
      label: "In progress",
      items: ["Talking to people who send and receive chilled food", "Connecting a first real sensor"],
    },
    {
      key: "planned",
      label: "Next",
      items: ["A first real-sensor trial", "Alerts that reach a phone"],
    },
  ],
} as const;
