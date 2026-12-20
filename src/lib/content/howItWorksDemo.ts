// Copy for the guided demo on the How it works page. The shipment, its
// readings and every number come from src/lib/demoShipment.ts. Nothing in
// the demo sends a message or talks to a real device.

export const intro = {
  eyebrow: "Simulated demo",
  headline: "Follow S2-DEMO from loading to review.",
  body: "One chilled seafood shipment in four short steps. Every reading is simulated, and nothing is sent.",
  reviewNote: "You're looking at the complete example. Replay the shipment to take each step yourself.",
};

export const steps = [
  { key: "loading", label: "Loading" },
  { key: "transport", label: "Transport" },
  { key: "warning", label: "Warning" },
  { key: "receiving", label: "Receiving" },
] as const;

export const nav = {
  stepOf: (n: number, total: number, label: string) => `Step ${n} of ${total} / ${label}`,
  back: "Back",
  replay: "Replay shipment",
  next: ["See the trip", "Review the warning", "Review as the buyer"],
  feedback: "Tell us about a delivery",
};

export const loading = {
  headline: "Where was the sensor placed?",
  body: "A loader links the sensor to the shipment. It measures the air beside the pallet.",
  cta: "Link demo sensor",
  linked: (sensorId: string, shipmentId: string) => `${sensorId} linked to ${shipmentId}.`,
  noteTitle: "Dispatch note",
  fields: {
    lot: "Lot",
    sensor: "Sensor",
    placement: "Placement",
    probe: "Product probe",
  },
  notLinked: "Not linked yet",
  placementValue: "Air beside the pallet",
  probeValue: "No reading attached",
  illustration: "The sensor hangs in the air beside the pallet, not inside the food.",
};

export const transport = {
  headline: "The air starts to warm up.",
  body: "In this example the cooling unit loses power one hour into the trip. Watch what happens to the sensor reading.",
  cta: "Simulate a power loss",
  skip: "Show full trip",
  playing: "Drawing the rest of the trip…",
  inspect: "Drag the handle, or use the arrow keys, to look at any minute.",
  peak: "Peak reading",
  above: "Above the example limit",
  aboveValue: (minutes: number) => `${minutes} minutes`,
};

export const warning = {
  headline: "What did dispatch see?",
  body: (lead: number, limit: string) =>
    `The first warning appeared ${lead} minutes before the first reading above ${limit} in this simulation. The timing will vary on other trips.`,
  alertTitle: "Temperature rising",
  alertBody: "Check the cooling unit and record what you find.",
  timeline: {
    warning: (m: number) => `Minute ${m} · warning`,
    above: (m: number) => `Minute ${m} · above limit`,
    back: (m: number) => `Minute ${m} · within limit`,
  },
  ack: "I've seen this",
  acked: "Seen in this demo. No message was sent.",
  estimateToggle: "How the estimate worked",
  estimate: (slope: string, temp: string, minutes: string, lead: number) => [
    `Over the last 30 minutes the air warmed by about ${slope} a minute.`,
    `The last reading was ${temp}, still under the limit.`,
    `A straight line at that rate reaches the limit in about ${minutes} minutes. The real reading crossed it ${lead} minutes later.`,
    "This is a simple trend, not a guarantee. On another trip the warning could come earlier, later or not at all.",
  ],
};

export const receiving = {
  headline: "What is still missing?",
  body: "The buyer can see the air reading. The temperature inside the food is still unknown. The receiving team decides what to check next.",
  reviewTitle: "Buyer review",
  fields: {
    lot: "Lot",
    measured: "Measured",
    source: "Source",
    peak: "Peak air reading",
  },
  measuredValue: "Air beside the pallet",
  sourceValue: (sensorId: string) => `Demo sensor ${sensorId}`,
  noteToggle: "Open the dispatch note",
  askCta: "Preview a question",
  question: (id: string) =>
    `Do you have a product temperature reading for ${id}? When and where was it taken?`,
  questionTitle: "Question for dispatch",
  previewOnly: "Preview only. Nothing was sent.",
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
};

export const faqLabel = "The questions we actually get";

export const faqs = [
  {
    key: "tive",
    question: "Why not just use Tive or another sensor company directly?",
    answer:
      "A sensor provides the readings. FARMILY is designed to link those readings to a shipment, flag a temperature issue, and produce a record the buyer can review at delivery. We're testing that workflow with simulated sensor data ahead of our first real-device pilot.",
  },
  {
    key: "buys",
    question: "Who actually buys the sensor?",
    answer:
      "Most likely the distributor. It could come with a FARMILY subscription that includes the hardware, or they could connect sensors they already own. Pricing isn't set yet.",
  },
  {
    key: "offline",
    question: "What happens with no internet connection?",
    answer:
      "Most shipment sensors keep recording without a signal and send everything once they reconnect, like a fitness tracker that keeps counting steps when your phone is at home. FARMILY is built to take those late readings and put them in the right place on the timeline.",
  },
  {
    key: "chain",
    question: "Is this blockchain?",
    answer:
      "It borrows one idea from it: records linked together so none can be quietly changed. No cryptocurrency, no tokens, nothing to buy.",
  },
  {
    key: "real",
    question: "Is this a real product today?",
    answer:
      "It's a working prototype tested with simulated sensor data. We're preparing for our first real-sensor pilot. There are no deployed pilots and no customers yet, and every shipment on this page is simulated.",
  },
] as const;
