/**
 * Wording for the new design's screens. The screens are a design proposal
 * with simulated data, so say "design" or "prototype", never "our app today".
 * Figures come from src/lib/designShipments.ts and are passed in, not typed.
 * No imports, so `npm test` can read it.
 */

export const SURVEY_URL = "https://forms.gle/eVE69bt4prAabcN76";
export const SAMPLE_REPORT = "/reports/farmily-sample-buyer-report-simulated.pdf";

export const designNote = "Design prototype. Simulated data.";

type Picture = { src: string; width: number; height: number; alt: string };
const phone = (name: string, alt: string): Picture => ({ src: `/images/product/${name}-phone.webp`, width: 680, height: 1407, alt });
const chart = (name: string, height: number, alt: string): Picture => ({ src: `/images/product/${name}.webp`, width: 1600, height, alt });

export const pictures = {
  warningPhone: phone("early-warning", "Phone screen for simulated lot SIM-1060, chilled kingfish. A notice says it is warming toward the limit, with the newest reading, an estimate of when it reaches the limit, and four figures for the journey so far."),
  buyerPhone: phone("buyer-report", "Buyer's report on a phone for simulated lot SIM-1060, chilled kingfish: highest cargo air, longest excursion, share of the journey measured and highest product temperature."),
  buyerChart: chart("buyer-chart", 1132, "Chart from the buyer's report for simulated lot SIM-1060. The cargo air line rises above the limit and falls back. The product probe line stays below the limit for the whole journey."),
  latePhone: phone("late-evidence-buyer", "Buyer's report on a phone for simulated lot SIM-1042, chilled sea bass. A notice says evidence received after sealing differs from the sealed finding, and each figure shows both results."),
  lateCompare: chart("late-evidence-compare", 833, "The distributor's comparison screen for simulated lot SIM-1042. A table sets the sealed finding beside the result with later records, which is marked as not sealed."),
};

// Home, straight after the truck.
export const product = {
  headline: "See when a delivery needs attention.",
  body: "A refrigerated truck can begin warming before it reaches its temperature limit. FARMILY uses sensor readings to highlight developing problems so the distributor can investigate.",
  lot: (id: string, cargo: string) => `${id} / ${cargo} / Simulated data`,
  facts: { air: "Cargo air", limit: "Example alert limit", trend: "Trend", rising: "Rising", eta: "Estimated time to the limit", etaValue: (m: number) => `About ${m} min` },
  estimate: (estimate: number, actual: number) =>
    `The estimate is a prediction, not a measurement. It said about ${estimate} minutes. In this simulation the first reading above the limit came after ${actual} minutes. Real deliveries vary.`,
  separate: "This is a different simulated shipment from the one in the truck above.",
  cta: { label: "Explore the simulated shipment", href: "/solution#step-4" },
};

// Home, the buyer's side.
export const buyer = {
  headline: (air: string) => `The air reached ${air}. What about the food?`,
  body: (air: string, probe: string) =>
    `In this simulated shipment, the cargo air reached ${air} while the product probe recorded a peak of ${probe}. Seeing both readings helps the buyer understand what was measured.`,
  figures: {
    air: "Highest cargo air temperature",
    probe: "Highest product probe temperature",
    above: "Time above the example air limit",
    measured: "Journey measured",
    minutes: (m: number) => `${m} minutes`,
  },
  regular: "“Regular readings” is about how much of the journey was measured. It is not a temperature result.",
  safety: "The report describes what the sensors recorded. It does not determine whether the food is safe to consume.",
  view: "View the sample buyer report",
  download: "Download the simulated PDF",
  fileNote: "PDF, 3 pages, 0.6 MB. No sign-up needed.",
};

export type Step = {
  title: string;
  /** Short label for the list of steps. */
  short: string;
  body: string;
  points?: readonly { term: string; text: string }[];
  /** What is in the software today, and what is only designed. */
  status: string;
  phone: Picture;
  /** Shown instead of the phone on wide screens. */
  chart?: Picture;
};

export const steps = {
  headline: "One shipment, step by step",
  sub: "Seven screens from the new FARMILY design, following one simulated lot of chilled kingfish from loading to the buyer. It is a separate example from the seafood delivery above.",
  lot: "SIM-1060 / Chilled kingfish",
  statusLabel: "Where this stands",
  listLabel: "Steps of the shipment",
  previous: "Previous",
  next: "Next",
  count: (i: number, n: number) => `Step ${i} of ${n}`,
};

export const STEPS: readonly Step[] = [
  {
    title: "Register the shipment",
    short: "Register",
    body: "The loading team enters the code on the sensor and says whether it measures air or the product. At loading, the sensor is linked to the shipment.",
    status: "Built and tested with simulated sensors. This screen is the new design.",
    phone: phone("register-sensor", "Phone screen, Connect a sensor. The code SIM-S21 is filled in, with its maker, name, and whether it measures the air or the product."),
  },
  {
    title: "Record where the sensor is",
    short: "Placement",
    body: "The same reading means different things in different places, so the team picks where the sensor sits.",
    points: [
      { term: "Cargo air", text: "The air around the goods." },
      { term: "Product probe", text: "The goods themselves, where the probe tip touches them." },
      { term: "Container air", text: "The air inside a shipping container, near the door." },
      { term: "Driver's cab", text: "Not the cargo at all. It can't show how the goods were kept." },
    ],
    status: "Built and tested with simulated sensors. The four pictures are the new design.",
    phone: phone("placement", "Phone screen, Where is the sensor? Four pictures to choose from: in the cargo air, on the product with a probe, in the container air, and in the cab. Cargo air is chosen."),
  },
  {
    title: "Keep loading without a signal",
    short: "No signal",
    body: "Loading bays often have poor signal. The loading record is kept on the phone and sent when the connection returns.",
    points: [
      { term: "Saved", text: "The record is stored on this phone." },
      { term: "Pending", text: "It is waiting for a connection. FARMILY doesn't have it yet." },
      { term: "Sent", text: "FARMILY has received it." },
    ],
    status: "Built and tested with simulated sensors. This screen is the new design.",
    phone: phone("saved-offline", "Phone screen without a signal. The loading record is saved on this device and marked Not sent yet, with one record waiting to send."),
  },
  {
    title: "Monitor the delivery",
    short: "Warming",
    body: "The cargo air starts to rise while it is still under the limit. The distributor sees the trend and has time to investigate.",
    status: "The warning is built and tested with simulated sensors. This layout is the new design.",
    phone: pictures.warningPhone,
    chart: chart("early-warning-chart", 913, "Temperature history for simulated lot SIM-1060 at 10:22. The cargo air line is rising toward the alert limit but is still below it. The product probe line is flat."),
  },
  {
    title: "Investigate an excursion",
    short: "Excursion",
    body: "The air has now passed the example limit. The distributor sees when it started, how long it has lasted, how high it went, and which limits were set for this load.",
    status: "Built with test alerts only. No alert reaches a real phone yet. This layout is the new design.",
    phone: phone("excursion", "Phone screen for simulated lot SIM-1060 during a temperature excursion, with the highest cargo air, how long it has lasted and the product temperature."),
    chart: chart("excursion-chart", 913, "Temperature history for simulated lot SIM-1060 at 10:56. The cargo air line has crossed the alert limit and the critical limit, and the time above is shaded. The product probe line stays below the limit."),
  },
  {
    title: "Share the buyer's report",
    short: "Report",
    body: "The receiving team opens a link. They see the highest air and product temperatures, how long the air was above the limit, how much of the journey was measured, and what is still unknown.",
    status: "Reports by link are built and tested with simulated data. This layout is the new design.",
    phone: pictures.buyerPhone,
    chart: pictures.buyerChart,
  },
  {
    title: "Check the original record",
    short: "Check",
    body: "After delivery the record is sealed. The buyer can check whether the sealed record has changed since then. The check is about the record only. It says nothing about the temperature or the food.",
    status: "Built and tested with simulated data, using a test time service. This layout is the new design.",
    phone: phone("verify", "Buyer's report on a phone. A green panel says the sealed record has not been changed, and that this is about the record only."),
  },
];

/** "#step-4" is the fourth step. Anything else is not about the steps. */
export function stepFromHash(hash: string): number | null {
  const m = /^#step-(\d)$/.exec(hash);
  const i = m ? Number(m[1]) - 1 : -1;
  return i >= 0 && i < STEPS.length ? i : null;
}

export const lateEvidence = {
  headline: "What if readings arrive after the report is issued?",
  body: "A sensor may reconnect after delivery and send readings that were previously unavailable. FARMILY preserves the original record and highlights when additional evidence changes the finding.",
  lot: "SIM-1042 / Chilled sea bass",
  separate: "This is a separate simulated shipment. It is not a later stage of the kingfish or seafood examples.",
  toggleLabel: "Choose which readings the chart shows",
  sealed: "Original sealed finding",
  later: "With additional readings",
  rows: { finding: "Finding", peak: "Highest cargo air", longest: "Longest excursion", coverage: "Journey measured" },
  none: "No excursion recorded",
  one: "One excursion identified",
  noTime: "None",
  minutes: (m: number) => `${m} min`,
  measure: "What changed",
  sealedNote: "The striped time has no readings, so it is unknown. The sealed finding can't say what happened then.",
  laterNote: (n: number) => `${n} readings arrived after sealing. This result is a new calculation and is not sealed. The original record is unchanged.`,
  chart: { limit: (l: string) => `${l} example limit`, loaded: "Loaded", delivered: "Delivered", unknown: "No readings", late: "Arrived later" },
  phoneCaption: "What the buyer sees.",
  compare: "See the distributor's comparison screen",
  status: "The warning about later readings is built and tested with simulated data. The comparison screen is a design proposal.",
};

export const pilot = {
  headline: "Help us test FARMILY on a real delivery.",
  body: "We are looking to work with refrigerated food distributors and receiving teams in the UAE to test whether buyers can receive clearer shipment evidence with fewer follow-up requests.",
  proposed: "Proposed pilot",
  items: ["One distributor", "One recurring delivery route", "A physical temperature logger", "One receiving partner", "An eight-week evaluation"],
  status: "This is a proposal. No pilot has started, and everything shown on this site is simulated.",
  primary: { label: "Discuss a pilot", href: "/contact?reason=pilot" },
  survey: { label: "Share your experience", note: "A short Google Form. It opens in a new tab." },
  investor: { lead: "Investor or potential partner?", label: "Contact the founder", href: "/contact?reason=investment" },
  research: { label: "What we've tested so far", href: "/research" },
};
