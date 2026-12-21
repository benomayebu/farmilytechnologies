// Keep published work, the simulator and future trials separate. Never use
// the traceability chapter as evidence for a live alert service.

export const intro = {
  eyebrow: "Research",
  headline: "What we know and what we're testing",
  body: "Our earlier published work explored food traceability. The current cold-chain prototype asks a narrower question about temperature records at delivery.",
  cta: { label: "Read the chapter", href: "#published" },
};

// The current study. Keep the status honest and dated by milestone, not by
// guesses.
export const study = {
  heading: "The current question",
  rows: [
    {
      label: "Research question",
      value: "Can a buyer get enough evidence to review a flagged delivery sooner, with fewer follow-up questions?",
    },
    {
      label: "Method",
      value: "A cold-chain prototype tested first on simulated trips, then conversations with people who send, transport and receive chilled food, then a first trial with a real sensor.",
    },
    {
      label: "Status",
      value: "Simulated trips tested. Conversations under way. The real-sensor trial hasn't started.",
    },
  ],
};

export const published = {
  heading: "Earlier research into food traceability",
  lead: "A peer-reviewed book chapter on recording food supply chain data so that later changes show.",
  text: "Omayebu, B., Al Assam, H. (2026). FARMILY: A Blockchain-Based Solution for Food Supply Chain Transparency. In: Hammi, B., El Madhoun, N. (eds) Securing the Digital Supply Chain. Springer, Cham.",
  href: "https://link.springer.com/chapter/10.1007/978-3-032-11119-7_9",
  linkLabel: "Read the published chapter",
  scope: "The chapter is about traceability. It does not test temperature warnings or a live alert service.",
};

export const simulator = {
  heading: "The website simulator",
  lead: "The demo on this site runs on two simulated trips of two hours each, with one reading a minute.",
  method: "Method / 120 minutes",
  normal: "Normal trip",
  interrupted: "Power interruption",
  above: (minutes: number, limit: string) => `${minutes} min above ${limit}`,
  peak: (peak: string) => `Peak ${peak}`,
  source: "Source",
  sourceValue: "Simulated readings",
  limits: (limit: string, at: number, projected: string, lead: number) => [
    `The ${limit} limit is an example, not a rule for every product.`,
    `At minute ${at} a straight-line estimate projected the limit in about ${projected} minutes. The first reading above it came ${lead} minutes later. A simple trend like this can be well off on another trip.`,
    "The sensor in the simulation measures the air beside the pallet, not the food itself.",
  ],
};

export const next = {
  heading: "What we'll measure next",
  lead: "With people who send and receive chilled food, we want to measure:",
  items: [
    "How long it takes until a buyer has enough evidence to decide.",
    "How many follow-up requests a questioned delivery needs.",
    "How much extra work the sensor adds at loading.",
  ],
  note: "We'll add interview counts here once they're collected, with dates, roles, regions and method.",
};
