import type { MetadataRoute } from "next";
import { STORY } from "@/lib/features";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

const routes = [
  "",
  "/solution",
  ...(STORY ? ["/buyer-report"] : []),
  "/about",
  "/research",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
