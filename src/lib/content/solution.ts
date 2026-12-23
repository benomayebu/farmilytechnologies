export const intro = {
  eyebrow: "How it works",
  headline: "Follow a refrigerated delivery",
  sub: "One simulated chilled seafood shipment, from loading to the buyer's review. Start inside the truck or jump to the view you need.",
  start: { label: "Look inside the truck", href: "#inside" },
  startDemo: "Start the walkthrough",
  review: { label: "Go to the buyer's review", href: "/solution?role=buyer#demo" },
};

/**
 * The 18-second silent recap of S2-DEMO from the visual kit. It plays only
 * when asked. The transcript is the film's full content in words.
 */
export const film = {
  eyebrow: "Recap",
  headline: "The same shipment in 18 seconds",
  sub: "A silent recap of the three views. It only plays when you press play.",
  src: "/media/farmily-handover.mp4",
  poster: "/media/farmily-handover-poster.webp",
  note: "Illustrative scenes. Simulated data.",
  transcriptToggle: "Read the transcript",
  transcript: [
    "This is a simulated chilled seafood shipment, S2-DEMO.",
    "The loading team records that the sensor measures the air beside the pallet.",
    "In the two-hour trip the air reading peaks at 9.4°C and stays above the example 5°C limit for 22 minutes.",
    "The food temperature is unknown. The receiving team needs a separate product reading to answer that question.",
  ],
  fallback: "Your browser can't play this video. Download the film",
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
