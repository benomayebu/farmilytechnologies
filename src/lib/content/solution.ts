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
 * Where FARMILY stands, with the software, the design and the plans kept
 * apart. Update this every time a milestone is finished.
 */
export const status = {
  eyebrow: "Where things stand",
  headline: "What exists, and what's next.",
  note: "FARMILY is a working prototype tested with simulated data. There are no customers and no real-sensor trial yet.",
  groups: [
    {
      key: "built",
      label: "Built, with simulated data",
      items: ["This demo and the simulator behind it", "Warnings before a limit is reached", "Loading records without a signal", "Buyer reports, and a check for changes"],
    },
    {
      key: "design",
      label: "Designed, not built",
      items: ["The new screens shown on this page", "Comparing two results side by side", "Marking a shipment as reviewed"],
    },
    {
      key: "planned",
      label: "Planned",
      items: [
        "Planned industry interviews with refrigerated food distributors and receiving teams",
        "Planned integration and testing with a physical temperature sensor",
        "A first real-sensor trial",
        "A pilot on one delivery route",
        "Alerts that reach a phone",
      ],
    },
  ],
} as const;
