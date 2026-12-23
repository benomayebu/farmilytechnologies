/**
 * Local switch for the inside-the-truck journey. Build with
 * NEXT_PUBLIC_INSIDE_DELIVERY=off to go back to the report-card hero and
 * hide the Inside and Sensor views. On by default.
 */
export const INSIDE_DELIVERY = process.env.NEXT_PUBLIC_INSIDE_DELIVERY !== "off";
