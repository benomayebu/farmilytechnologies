/** Why someone is writing. `key` is for links, `label` is what we receive. */
export const REASONS = [
  // Offered by the redesign only (src/lib/features.ts).
  { key: "discussion", label: "Discuss a delivery", story: true },
  { key: "pilot", label: "Pilot enquiry" },
  { key: "distribution", label: "Distribution partnership" },
  { key: "sensor", label: "Sensor integration partnership" },
  { key: "research", label: "Industry research" },
  { key: "investment", label: "Investment enquiry" },
  { key: "general", label: "General enquiry" },
] as const;

/** The form's option for /contact?reason=…, or null if it isn't one of ours. */
export function reasonLabel(key: string | null): string | null {
  return REASONS.find((r) => r.key === key)?.label ?? null;
}
