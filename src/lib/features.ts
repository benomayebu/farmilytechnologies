/**
 * Local switch for the inside-the-truck journey. Build with
 * NEXT_PUBLIC_INSIDE_DELIVERY=off to go back to the report-card hero and
 * hide the Inside and Sensor views. On by default.
 */
export const INSIDE_DELIVERY = process.env.NEXT_PUBLIC_INSIDE_DELIVERY !== "off";

/**
 * Local switch for the "one questioned delivery" redesign: the new Home, the
 * Buyer report page, the menu, colours, and the changed parts of How it works,
 * About, Research and Contact. Build with NEXT_PUBLIC_DELIVERY_STORY=off to
 * get the site as it was at 514709b, links included. On by default.
 */
export const STORY = process.env.NEXT_PUBLIC_DELIVERY_STORY !== "off";
