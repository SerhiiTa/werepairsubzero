import type { Metadata } from "next";

export const SITE_URL = "https://werepairsubzero.com";
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const AGENT_API_URL =
  "https://werepairsubzero-booking.werepairsubzero.workers.dev/agent";

// Next.js replaces (does not merge) openGraph per page, so every page
// builds its full set of tags here.
export function pageMetadata(path: string, title: string, description: string, photo?: { url: string; alt: string }): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = photo ?? { url: `${SITE_URL}/kitchen-whyus.jpg`, alt: "Sub-Zero refrigerator in a kitchen" };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "WeRepairSubZero", locale: "en_US", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function cityServiceSchema(city: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name: `Sub-Zero Repair in ${city}, TX`,
    serviceType: "Sub-Zero refrigerator and freezer repair",
    description,
    url: `${SITE_URL}${path}`,
    areaServed: { "@type": "Place", name: `${city}, TX` },
    provider: { "@id": BUSINESS_ID },
  };
}
