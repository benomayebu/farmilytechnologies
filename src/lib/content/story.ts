/**
 * Wording for the "one questioned delivery" redesign (src/lib/features.ts).
 * Two simulated shipments appear here and never share a figure: SIM-1060
 * (kingfish) and SIM-1042 (sea bass). Figures come from designShipments.ts and
 * are passed in, not typed. No imports, so `npm test` can read it.
 *
 * FARMILY is still being built, so say "is building", "aims to", "proposed".
 */

export const simulated = "Design prototype · Simulated data";

export const seo = {
  title: "FARMILY Technologies | Cold Chain Monitoring and Shipment Evidence",
  description:
    "FARMILY is developing software to bring loading checks, temperature readings and receiving records together for refrigerated food distributors in the UAE.",
  image: "/social/farmily-delivery-preview.jpg",
  imageAlt:
    "A refrigerated truck at a loading dock at dusk, beside the words: When a buyer questions a delivery, show what happened. FARMILY, design prototype, simulated data.",
};

export const hero = {
  audience: "For refrigerated food distributors in the UAE.",
  headline: ["When a buyer questions a delivery,", "show what happened."],
  body: "FARMILY is developing software to bring loading checks, temperature readings and receiving records together, helping distributors respond to delivery disputes and reduce avoidable delays.",
  primary: { label: "Explore a simulated delivery", href: "#air-or-fish" },
  secondary: { label: "Discuss a pilot", href: "/contact?reason=pilot" },
};

export const air = {
  headline: "Was it the air or the fish?",
  body: (t: string) => `The air in the truck reached ${t}. What does that tell us about the fish?`,
  hint: "Take the probe away and see what you still know.",
  toggle: "Readings to show",
  both: "Air and probe",
  only: "Air only",
  airPeak: "Air peak",
  probePeak: "Probe peak",
  airNow: "Air",
  probeNow: "Probe",
  at: (t: string) => `at ${t}`,
  unknown: "Unknown",
  noProbe: "No probe on the fish",
  withProbe: (t: string) => `The probe peaked at ${t}. It measured one spot on the fish. Neither reading establishes food safety.`,
  withoutProbe: "Without a probe, the temperature of the fish is unknown. Truck air alone can't tell us.",
  airLine: "Cargo air",
  probeLine: "Product probe",
  limit: (l: string) => `${l} example limit`,
  slider: "Move through the trip",
  reset: "Show the peaks",
  gaps: (n: number) => `Striped edges: no readings, so ${n} minutes are unknown. Lines join readings taken every 5 minutes.`,
  table: (n: number) => `See all ${n} readings`,
  tableTime: (sensor: string) => `${sensor}, time`,
  tableTemp: (sensor: string, unit: string) => `${sensor}, ${unit}`,
  tableMore: "Scroll inside the table to see every reading.",
  tableCaption: "Every reading shown on the chart, for simulated shipment SIM-1060",
  chart: (airPeak: string, airAt: string, probe: string | null) =>
    `Temperature from 09:00 to 12:05. The air rises to ${airPeak} at ${airAt} and falls again. ${probe ? `The probe rises slowly to ${probe}.` : "The product temperature is unknown."}`,
};

export const questions = {
  headline: "One delivery. Three questions.",
  body: "Each team can answer a different one. A missing answer should stay visible, because it is hard to fill in later.",
  shipment: (id: string, cargo: string) => `The same delivery · ${id} · ${cargo}`,
  loading: {
    stage: "Loading",
    status: "Proposed",
    question: "What left the warehouse?",
    photo: { src: "/images/inside/truck.webp", alt: "Illustration of an open refrigerated truck at a dock, with insulated cartons strapped to a pallet inside." },
    rows: (firstAir: string) => [
      { label: "Truck, before loading", value: "Not recorded" },
      { label: "Fish, before loading", value: "Product temperature at loading unknown" },
      { label: "First reading", value: `${firstAir}, truck air, after loading` },
    ],
    note: "A loading check would record both, separately, each with its time, sensor, position and shipment.",
  },
  transit: {
    stage: "In transit",
    status: "Simulated",
    question: "What did the sensor see?",
    choose: "Choose a sensor",
    drawing: "Drawing of a refrigerated trailer with its side cut away. One sensor hangs in the air above the cartons. Another has a probe in a carton of fish.",
    air: (id: string, peak: string, at: string) => ({
      label: "Air sensor",
      text: `${id} measures the air in the truck. It peaked at ${peak} at ${at}. It doesn't know how warm the fish is.`,
    }),
    probe: (id: string, peak: string, at: string) => ({
      label: "Product probe",
      text: `${id} is on the fish. It peaked at ${peak} at ${at}. It speaks for that one spot, not the whole load.`,
    }),
    note: (n: number) => `Before the first reading and after the last, ${n} minutes are unknown.`,
  },
  arrival: {
    stage: "Arrival",
    status: "Proposed",
    question: "What did the buyer find?",
    photo: { src: "/images/roles/buyer.webp", alt: "Illustration of a person in a hairnet and gloves writing on a clipboard beside stacked insulated cartons." },
    rows: (minutes: number, total: number, delivered: string) => [
      { label: "Trip record", value: `${minutes} of ${total} minutes measured` },
      { label: "Delivered", value: delivered },
      { label: "Receiving check", value: "Not recorded" },
    ],
    note: "A receiving check is one reading at one moment, with its own time. It sits beside the trip record and doesn't replace it.",
  },
  illustration: "Illustrations. The people, truck and sensors are fictional.",
  link: { label: "Follow all seven steps", href: "/solution#steps" },
};

export const report = {
  headline: "Give the buyer the details behind the graph.",
  body: (minutes: string, limit: string) =>
    `In this example, the air was above the ${limit} example limit for ${minutes}. The buyer can see that, and what nobody measured.`,
  title: "What the buyer sees",
  figures: { air: "Highest truck air", above: "Air above the limit", probe: "Highest product probe", measured: "Trip measured" },
  minutes: (n: number) => `${n} minutes`,
  at: (time: string) => `at ${time}`,
  span: (from: string, to: string) => `${from} to ${to}`,
  covered: (a: number, b: number) => `${a} of ${b} min`,
  bar: "The trip, minute by minute",
  legend: { ok: "Measured, below the limit", above: "Measured, above the limit", unknown: "No readings" },
  barLabel: (a: number, b: number, n: number, from: string, to: string) =>
    `Of ${b} minutes, ${a} were measured and ${n} are unknown. The air was above the example limit from ${from} to ${to}.`,
  unknown: (n: number) => `${n} minutes remain unknown.`,
  coverage: "Trip measured is about time with readings. It doesn't mean the temperature was in range.",
  read: { label: "How to read the report", href: "/buyer-report" },
  download: "Download sample report (PDF)",
};

export const late = {
  shipment: (id: string) => `Another delivery · ${id} · Simulated sea bass`,
  headline: "What if more readings arrive later?",
  body: "A sensor can lose its signal and send its readings after the record is closed. They cover time nobody could see before, so the finding can change.",
  toggle: "Which record to show",
  original: "Original record",
  updated: "Updated assessment",
  sealed: "Sealed after delivery",
  unsealed: "Worked out later, not sealed",
  covered: (pct: string) => `${pct} of the trip measured`,
  rows: { excursion: "Time above the limit", air: "Highest cargo air", product: "Product temperature" },
  none: "None recorded",
  minutes: (n: number, limit: string) => `${n} minutes above ${limit}`,
  unknown: "Unknown",
  limit: (l: string) => `The ${l} limit is an example. No probe was used, so the product stays unknown.`,
  keep: "The original stays separate and unchanged, so anyone can see what the buyer knew at the time. A PDF is a fixed copy, so one already downloaded can't update itself.",
  link: { label: "See the full comparison", href: "/solution#late-evidence" },
};

export const trust = {
  heading: "Evidence you can understand.",
  body: "Knowing what was measured is important. Knowing what remains uncertain matters just as much.",
  items: [
    { key: "record", name: "Record integrity", text: "Original sealed records remain separate from subsequent assessments, helping teams understand what changed." },
    { key: "sensor", name: "Evidence transparency", text: "Sensor locations, missing readings and measurement coverage are made visible." },
    { key: "checklist", name: "Responsible reporting", text: "Temperature reports support professional judgement and established receiving procedures." },
  ],
} as const;

export const closing = {
  headline: "What happened the last time a delivery was questioned?",
  body: "We'd like UAE distributors and receiving teams to walk us through one. You don't need to share trading partners' names or confidential files.",
  paths: [
    {
      audience: "Distributors and fleet operators",
      heading: "Make delivery questions easier to answer.",
      text: "Explore how clearer loading and temperature records could help your team investigate delivery disputes and reduce unnecessary follow-up work.",
      action: { label: "Discuss a pilot", href: "/contact?reason=pilot" },
    },
    {
      audience: "Buyers and receiving teams",
      heading: "See what happened before delivery.",
      text: "Explore a sample shipment report showing temperature readings, missing information and evidence that arrived later.",
      action: { label: "Preview a buyer report", href: "/buyer-report" },
    },
  ],
  survey: "Share your experience through our short survey.",
  goals: { label: "What we're working towards", href: "/research#goals" },
};

export const goals = {
  heading: "What we're working towards",
  lead: "These are development objectives. Results will depend on customer workflows, compatible equipment, technical validation and real-world testing.",
  items: [
    { name: "Faster receiving", text: "FARMILY aims to help receiving teams review temperature records sooner and reduce avoidable delays." },
    { name: "Dispute support", text: "We aim to help distributors organise clearer evidence when a delivery is disputed." },
    { name: "Food safety support", text: "We are developing tools to help food safety professionals review temperature readings, gaps and exceptions." },
    { name: "Sensor compatibility", text: "We aim to connect FARMILY with a growing range of existing temperature sensors and monitoring systems." },
    { name: "Temperature research", text: "We plan to investigate whether shipment conditions can help estimate changes in product temperature." },
    { name: "Operational savings", text: "We aim to evaluate whether clearer delivery records can reduce administrative work, unnecessary waiting and associated costs." },
  ],
};

export const guide = {
  seo: {
    title: "Sample Buyer Report | FARMILY Technologies",
    description:
      "Read a simulated buyer report for one refrigerated delivery: what each number means, what was measured, and what the report cannot establish.",
  },
  eyebrow: (id: string) => `Buyer report · ${id}`,
  headline: "What the buyer sees, and what it means",
  body: "This is a sample report for one simulated delivery of chilled kingfish. You can read it here or download it. You don't need to sign up.",
  numbers: "What the numbers mean",
  terms: (f: { air: string; airAt: string; probe: string; probeAt: string; above: string; from: string; to: string; limit: string; minutes: number; total: number; unknown: number; pct: string }) => [
    { term: "Highest truck air", value: f.air, text: `The warmest the air got, at ${f.airAt}. Air warms and cools faster than the fish does.` },
    { term: "Air above the limit", value: f.above, text: `From ${f.from} to ${f.to}. The ${f.limit} limit is an example set for this load. It isn't a regulation.` },
    { term: "Highest product probe", value: f.probe, text: `The warmest the probe got, at ${f.probeAt}. It touched one spot, so it can't speak for the whole load.` },
    { term: "Trip measured", value: f.pct, text: `The two sensors together covered ${f.minutes} of ${f.total} minutes, and ${f.unknown} are unknown. This is about time with readings, not time in range.` },
  ],
  limitsHeading: "What this report cannot establish",
  limits: [
    { term: "Whether the food is safe", text: "That is for the responsible team, following its own procedures." },
    { term: "The temperature of the whole load", text: "Each sensor describes the place where it was." },
    { term: "What happened without readings", text: "Those minutes are unknown. They are never counted as in range." },
    { term: "The condition before loading", text: "The first reading came after the trip began." },
    { term: "What the buyer found on arrival", text: "No receiving check is in this record." },
  ],
  integrityHeading: "What the check for changes covers",
  integrity:
    "The report can be checked for changes made after it was sealed. That is about the record only. Whether the sensor was accurate, where it sat and the condition of the food all need separate evidence.",
  pdfHeading: "Take the sample with you",
  pdf: "A 3-page PDF of the same delivery. The delivery, the readings and the check for changes inside it are all simulated.",
  view: "Open the sample PDF",
  cta: { label: "Discuss a delivery", href: "/contact?reason=discussion" },
};

export const how = {
  sub: "One simulated delivery of chilled kingfish, from the loading bay to the buyer's report. Then step inside a truck and try it yourself.",
  start: { label: "Follow the seven steps", href: "#steps" },
  demo: { label: "Go to the interactive demo", href: "#demo" },
  steps: "Seven screens from the FARMILY design, following one lot from loading to the buyer. Each step says what is built and what is only designed.",
  groups: [
    { label: "Loading", to: 3 },
    { label: "Transport", to: 5 },
    { label: "Arrival", to: 7 },
  ],
  late: "This is a separate simulated shipment. It is not a later stage of the kingfish delivery.",
  tryEyebrow: "S2-DEMO · Chilled seafood · Simulated data",
  tryHeading: "Now try one yourself",
  tryBody: "This is a third, separate delivery. It has one sensor, in the air beside the pallet, so the temperature of the food stays unknown. Look inside the truck, then see the trip as each team.",
  statusHeading: "What exists today, and what is planned",
  statusBody: "FARMILY is a working prototype tested with simulated data. There are no customers and no real-sensor trial yet.",
  statusLink: { label: "See where things stand", href: "/research#status" },
};

export const about = {
  headline: "Why we started with a questioned delivery",
  body: "A buyer questions a chilled delivery. The distributor has to explain what was loaded, where the sensor was, what it recorded and what nobody knows. We are building software to bring those records together.",
  cta: { label: "Discuss a delivery", href: "/contact?reason=discussion" },
  missionHeading: "Our mission",
  mission: "To make refrigerated deliveries easier to understand, document and investigate through clearer, more reliable temperature evidence.",
  visionHeading: "Our vision",
  vision: "A future where businesses across the food supply chain can make better-informed decisions using trustworthy and accessible delivery records.",
  focus: "Our initial focus is the UAE, with a longer-term ambition to support refrigerated food supply chains across the GCC and wider international trade corridors.",
  valuesHeading: "What we value",
  values: [
    { name: "Transparency", text: "Make missing information visible." },
    { name: "Accountability", text: "Help teams understand what was recorded and when." },
    { name: "Integrity", text: "Preserve original records and distinguish subsequent evidence." },
    { name: "Practicality", text: "Design around real operational conditions." },
    { name: "Collaboration", text: "Help distributors and buyers investigate delivery questions together." },
  ],
  whoHeading: "Benjamin Omayebu",
  whoRole: "Founder",
  who: "Benjamin leads FARMILY Technologies, building on his published research into verifiable food supply chain records. His focus is helping distributors and receiving teams understand what happened during refrigerated deliveries and resolve temperature-related questions with clearer evidence.",
  research: { label: "Read about the research", href: "/research#published" },
  ideasHeading: "Two ideas we haven't settled",
  ideas: [
    "Something nobody checked at dispatch can be hard to work out at delivery.",
    "The check may have been done, and the record is simply hard to find.",
  ],
  ideasNote: "They need different answers. We want to hear from people who control loading, receive goods or answer buyers' questions.",
};

/** The status list moved from How it works to Research, so "this page" is wrong there. */
export const statusItems: Record<string, string> = {
  "This demo and the simulator behind it": "The interactive demo and the simulator behind it",
  "The new screens shown on this page": "The new screens shown in How it works",
};
/** The status list moved from How it works to Research, so "this page" is wrong there. */
