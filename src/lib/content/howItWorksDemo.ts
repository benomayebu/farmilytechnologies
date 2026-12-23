// Copy for the guided demo on the How it works page. The shipment, its
// readings and every number come from src/lib/demoShipment.ts. Nothing in
// the demo sends a message or talks to a real device.

export const intro = {
  eyebrow: "Shipment walkthrough",
  headline: "One delivery. Three perspectives.",
  body: "Follow one chilled seafood shipment as the loading team, the distributor and the buyer. Every reading is simulated, and nothing is sent.",
  completedNote: "You're viewing the completed example. Replay the shipment to take each step yourself.",
  tablistLabel: "Choose a view of the shipment",
  noscript:
    "This walkthrough needs JavaScript. In short: sensor FM-DEMO-1 measured the air beside the pallet of S2-DEMO. After a simulated power loss the air was above the 5°C example limit for 22 minutes and peaked at 9.4°C. The product temperature is unknown, so the buyer still needs the receiving team's check.",
};

export const roles = [
  { key: "loading", label: "Loading team" },
  { key: "distributor", label: "Distributor" },
  { key: "buyer", label: "Buyer" },
] as const;

export const nav = {
  back: "Back",
  replay: "Replay shipment",
  feedback: "Tell us about a delivery",
};

export const cards = {
  lot: (cargo: string, id: string) => `${cargo} / ${id}`,
  rows: {
    sensor: "Sensor ID",
    location: "Location",
    connection: "Connection",
    batch: "Batch",
    cargo: "Cargo",
    placement: "Sensor location",
    limit: "Example limit",
    above: (limit: string) => `Above ${limit}`,
    peak: "Peak air reading",
  },
  simulated: "Simulated",
  notLinked: "Not linked yet",
  placement: "Air beside the pallet",
  connection: {
    online: "Online",
    offline: "Offline",
    sending: "Sending",
    sent: "Online",
  },
  loadingTitle: "Loading record",
  saved: { title: "Saved on this phone", body: "Waiting for a connection to send." },
  sending: { title: "Sending to FARMILY", body: "Waiting for the server to confirm." },
  sent: { title: "Sent to FARMILY", body: "One loading confirmed." },
  timelineTitle: "Trip timeline",
  timeline: {
    power: "Cooling unit loses power (simulated event)",
    warning: "Early warning",
    above: (limit: string) => `First reading above ${limit}`,
    peak: (peak: string) => `Peak air reading of ${peak}`,
    back: "Back within the limit",
    minutes: (m: number) => `${m} min`,
    note: "Times are measured from loading.",
    normal: (limit: string) => `No warning. The air stayed under the ${limit} example limit for the whole trip.`,
  },
  tripTitle: "Air beside the pallet",
  peakSoFar: "Peak so far",
  aboveSoFar: (limit: string) => `Above ${limit}`,
  minutes: (m: number) => `${m} min`,
  onHold: "Delivery on hold",
  withinLimit: "Air within the example limit",
  unknown: "Product temperature unknown",
  askCheck: "Ask for the receiving temperature check.",
  airOnly: "The sensor measured air, not the food.",
  evidence: {
    title: "How complete is this evidence?",
    journey: "Journey",
    journeyValue: (m: number) => `${m} minutes from loading`,
    frequency: "Readings",
    frequencyValue: "One a minute",
    source: "Measured by",
    sourceValue: (id: string) => `Air sensor ${id}`,
    coverage: "Coverage",
    coverageValue: (covered: number, total: number) =>
      covered === total ? `Readings for all ${total} minutes` : `Readings for ${covered} of ${total} minutes`,
    gap: (m: number) => `No readings for ${m} minutes`,
    receiving: "Receiving check",
    receivingValue: "Not recorded",
    outstandingTitle: "Still needed",
    outstanding: "The product temperature at receiving, from the buyer's own check.",
  },
};

export const loading = {
  stage: "Loading team / Link the sensor",
  headline: "Where is the sensor?",
  body: "A worker links the sensor to the seafood shipment and records where it sits. That detail matters at delivery.",
  measures: "This sensor measures the air around the load.",
  link: "Link the demo sensor",
  next: "Follow the shipment",
  offline: "Try without signal",
  probeToggle: "What would a probe measure?",
  probeAnswer:
    "A probe goes into the food and measures the product itself. This example only has an air sensor, so the product temperature stays unknown.",
};

export const offline = {
  stage: "Loading / Without signal",
  headline: "Save without signal.",
  body: "The phone keeps the loading entry until it can reach FARMILY. The office can see it once the server confirms receipt.",
  label: "Simulated connection",
  restore: "Restore connection",
  sending: "Sending…",
  skip: "Skip to the shipment",
  next: "Follow the shipment",
  note: "An illustration only. This website hasn't saved a real loading.",
};

export const transport = {
  stage: "Distributor / Follow the shipment",
  headline: "What changed?",
  body: "The refrigeration unit loses power in this simulation. Watch the reading rise, cross the example limit and recover.",
  doneHeadline: (peak: string) => `The air peaked at ${peak}.`,
  doneBody: (limit: string, minutes: number) => `The air was above the example limit of ${limit} for ${minutes} minutes.`,
  normalHeadline: "The same trip, power on.",
  normalBody: "The same trip with the power left on. The reading stays under the example limit.",
  incident: "Simulate a power loss",
  normal: "Show a normal trip",
  full: "Show full trip",
  pause: "Pause",
  resume: "Resume",
  next: "Review the warning",
  nextNormal: "See the timeline",
};

export const warning = {
  stage: "Distributor / Review the warning",
  headline: "Review the warning.",
  body: "In this simulation, the warning came four minutes before the first reading above the example limit. Acknowledging it leaves the incident on record.",
  caveat: "The timing will vary on other trips. This is not a promise of four minutes' notice.",
  normalHeadline: "No warning on this trip.",
  normalBody: "The air stayed under the example limit, so no warning appeared.",
  alertTitle: "The air temperature is rising.",
  alertBody: "Check the cooling unit and record what you find.",
  ack: "I've seen this",
  acked: "Seen in this demo. The incident stays on record. No message was sent.",
  next: "See the buyer's report",
  estimateToggle: "How the estimate worked",
  estimate: (slope: string, temp: string, minutes: string, lead: number) => [
    `Over the last 30 minutes the air warmed by about ${slope} a minute.`,
    `The last reading was ${temp}, still under the limit.`,
    `A straight line at that rate reaches the limit in about ${minutes} minutes. The real reading crossed it ${lead} minutes later.`,
    "This is a simple trend, not a guarantee. On another trip the warning could come earlier, later or not at all.",
  ],
};

export const buyer = {
  stage: "Buyer / The report",
  headline: (peak: string) => `Did the seafood reach ${peak}?`,
  normalHeadline: "What does the buyer still need?",
  body: "The air beside the pallet was above the example limit. That doesn't tell us how warm the food got.",
  normalBody: "The air beside the pallet stayed within the example limit. The sensor still measured air, not the food.",
  question: "What would you still ask the distributor?",
  answer: "We don't know how warm the seafood got. Ask whether anyone checked the food itself. The sensor measured the air beside the pallet, so it can't tell you how warm the product got. Ask for the receiving team's product temperature check. It only describes that moment.",
};

export const chart = {
  title: (id: string) => `Air temperature · ${id}`,
  limitLabel: (limit: string) => `Example limit ${limit}`,
  sliderLabel: "Look at a minute of the trip",
  axis: ["Start", "1 hour", "2 hours"],
  status: {
    inRange: "In range",
    powerLost: "Power lost",
    warned: "Warning shown",
    aboveLimit: "Above example limit",
    backInRange: "Back within limit",
  },
  events: {
    powerLost: "Cooling unit loses power",
    warned: "Warning shown",
    above: (limit: string) => `Above the ${limit} limit`,
    restored: (peak: string) => `Power restored, peak ${peak}`,
    back: "Back within the limit",
  },
  summaryBefore: (lo: string, hi: string, limit: string) =>
    `First hour: readings between ${lo} and ${hi}, under the ${limit} example limit.`,
  summaryAfter: (limit: string, peak: string, minutes: number, from: string, to: string) =>
    `Above the ${limit} example limit for ${minutes} minutes, from ${from} until ${to}. Peak ${peak}.`,
  summaryNormal: (lo: string, hi: string, limit: string) =>
    `Whole trip: readings between ${lo} and ${hi}, under the ${limit} example limit throughout.`,
  tableToggle: "Show the readings as a table",
  tableCaption: "Air temperature beside the pallet, every five minutes, simulated",
  tableTime: "Time from loading",
  tableTemp: "Air temperature",
};

export const faqLabel = "Questions";

export const faqs = [
  {
    key: "connect",
    question: "How does a sensor connect to FARMILY?",
    answer:
      "In the demo it doesn't: every reading is simulated. The plan is for the loading team to link a sensor to a shipment by its ID, as the demo shows. We haven't connected a real sensor yet. Our first device trial will test that.",
  },
  {
    key: "signal",
    question: "What happens without signal?",
    answer:
      "The demo illustrates the idea: the loading entry stays on the phone and is sent once a connection returns. Some sensors also store readings and upload them later, and how much they keep varies by model. A delayed upload can't warn anyone while the device is out of signal. We still need to test this on a real phone and sensor.",
  },
  {
    key: "air",
    question: "What does an air reading tell you?",
    answer:
      "How warm the air near the sensor was. It doesn't tell you the temperature inside the food. That needs a product probe or a receiving check, which the demo shows as missing.",
  },
  {
    key: "buyer",
    question: "What would a buyer receive?",
    answer:
      "In the demo, a review card: the batch, where the sensor was, the example limit, how long the air was above it, the peak, and what's still unknown. How and when a real buyer would get it isn't decided yet.",
  },
  {
    key: "simulated",
    question: "Which parts are simulated?",
    answer:
      "All of it: the readings, the power loss, the warning, the connection and the buyer review. The other screens on this page come from a development build running simulated trips.",
  },
  {
    key: "decides",
    question: "Who decides whether to accept the delivery?",
    answer:
      "The buyer's authorised receiving team. FARMILY shows what was measured and what is missing. It doesn't make the decision.",
  },
] as const;
