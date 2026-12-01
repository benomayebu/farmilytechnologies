// Copy for the guided demo on the Solution page. The shipment, its readings
// and every number come from src/lib/demoShipment.ts.

export const intro = {
  eyebrow: "Simulated demo",
  headline: "Try a simulated shipment.",
  body: "One chilled seafood shipment, S2-DEMO. Add the sensor, cut the reefer power, read the warning, then check the sealed report. Every reading is simulated.",
};

export const steps = [
  { key: "sensor", label: "Add the sensor" },
  { key: "monitor", label: "Monitoring" },
  { key: "warning", label: "The warning" },
  { key: "evidence", label: "The evidence" },
] as const;

export const nav = {
  stepOf: (n: number, total: number, label: string) => `Step ${n} of ${total} · ${label}`,
  back: "Back",
  restart: "Restart demo",
  next: ["See shipment monitoring", "Review the warning", "View sealed report"],
  pilot: "Talk to us about piloting",
  handoff: (lead: number) =>
    `FARMILY sent a warning ${lead} minutes before the shipment crossed the example limit.`,
};

export const sensor = {
  headline: "Add the sensor to the shipment.",
  body: "At the loading dock, someone scans the sensor and links it to the load. From then on it reports a reading every minute.",
  scanCta: "Scan demo sensor",
  scanned: (sensorId: string, shipmentId: string) =>
    `Demo sensor ${sensorId} linked to ${shipmentId}.`,
  fields: {
    sensor: "Sensor",
    shipment: "Shipment",
    cargo: "Cargo",
    limit: "Example limit for this shipment",
    interval: "Readings",
  },
  intervalValue: "Every minute",
  waiting: "Not linked yet",
  whoseSensor: {
    toggle: "Whose sensor is it?",
    body: "FARMILY doesn't make sensors. A sensor provides the readings. FARMILY is designed to link those readings to a shipment, flag a temperature issue, and produce a record the buyer can review at delivery. No real device is connected yet.",
  },
};

export const monitor = {
  headline: "Watch the shipment.",
  body: "The trip is an hour in and the load is cold. Cut the reefer power and watch what the readings do.",
  breakCta: "Simulate a power loss",
  playing: "Playing the rest of the trip…",
  replay: "Drag the handle, or use the arrow keys, to look at any minute.",
};

export const warning = {
  headline: "The warning comes before the limit.",
  body: "FARMILY draws a straight line through the last 30 minutes of readings. When that line reaches the limit within 40 minutes, it warns. This is a demo preview of the alert.",
  alertTitle: (id: string) => `Early warning · ${id}`,
  alertBody: (limit: string, minutes: number) =>
    `Temperature is rising. At this rate it reaches the ${limit} example limit in about ${minutes} minutes. Check the reefer power.`,
  sentAt: (time: string) => `Sent at ${time} into the trip (simulated)`,
  whyLabel: "Why it appeared",
  whySlope: (slope: string) => `Rising ${slope} a minute over the last 30 minutes`,
  whyTemp: (temp: string) => `Last reading ${temp}, still under the limit`,
  whyCross: (minutes: number, lead: number) =>
    `Projected to cross in about ${minutes} minutes. It crossed ${lead} minutes after the warning.`,
  ack: "I've seen this",
  acked: "Marked as seen. In FARMILY this stops the alert going to the next person.",
};

export const proof = {
  headline: "Check the evidence.",
  body: "This is the report a buyer or an inspector would look at on delivery. It shows what the sensor recorded, and whether that record has changed since it was sealed.",
  tamperToggle: "How is it tamper-evident?",
  tamperBody: "Each reading is linked to the one before it, and the set is sealed at the end of the trip. Changing any reading after sealing breaks that link, and the check shows it.",
  reportTitle: "Sealed shipment report",
  fields: {
    peak: "Peak temperature",
    above: "Above the example limit",
    within: "Within the example limit",
    warned: "Early warning",
    gaps: "Missing readings",
  },
  warnedValue: (lead: number) => `${lead} min before the limit`,
  noGaps: "None",
};

export const chart = {
  title: (id: string) => `Cargo temperature · ${id}`,
  limitLabel: (limit: string) => `Example limit ${limit}`,
  sliderLabel: "Look at a minute of the trip",
  axis: ["0h", "1h", "2h"],
  status: {
    inRange: "In range",
    powerLost: "Power lost",
    warned: "Early warning sent",
    aboveLimit: "Above example limit",
    backInRange: "Back within limit",
  },
  events: {
    powerLost: "Reefer power lost",
    warned: "Early warning sent",
    above: (limit: string) => `Above the ${limit} limit`,
    restored: (peak: string) => `Power restored, peak ${peak}`,
    back: "Back within the limit",
  },
  summaryBefore: (lo: string, hi: string, limit: string) =>
    `First hour: readings between ${lo} and ${hi}, under the ${limit} example limit.`,
  summaryAfter: (limit: string, peak: string, minutes: number, from: string, to: string) =>
    `Above the ${limit} example limit for ${minutes} minutes, from ${from} until ${to}. Peak ${peak}.`,
};

export const faqHints = [
  "Two worth opening here: whose hardware it is, and who pays for it.",
  "Fair to ask at this point whether any of this exists yet.",
  "The offline question is answered in full below.",
  "Including the one about blockchain.",
];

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
