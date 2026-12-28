import type { Metadata } from "next";
import { seo } from "@/lib/content/story";
import { STORY } from "@/lib/features";

/** The bare domain redirects here, so this is the address search engines should keep. */
export const SITE_URL = "https://www.farmilytechnologies.com";
export const SITE_NAME = "FARMILY Technologies";

export const HOME = {
  path: "/",
  title: "FARMILY Technologies | Cold Chain Monitoring and Shipment Evidence",
  description:
    STORY ? seo.description : "Explore how FARMILY helps refrigerated food distributors monitor temperature changes and share verifiable shipment records with buyers.",
};

const image = {
  url: STORY ? seo.image : "/social/farmily-link-preview.jpg",
  width: 1200,
  height: 630,
  alt: STORY ? seo.imageAlt : "A refrigerated truck at a loading dock at dusk, beside the words: A chilled delivery is on hold. What happened? FARMILY, interactive prototype using simulated shipment data.",
};

/**
 * One page's title, description, address and share card. Next replaces the
 * whole openGraph block on each page, so every page gets a full one.
 */
export function pageMeta({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_GB", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Plain facts about who runs the site. No ratings, offers or customers. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "FARMILY",
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: "benjamin.omayebu@farmilytechnologies.com",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "FARMILY",
      url: SITE_URL,
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};
