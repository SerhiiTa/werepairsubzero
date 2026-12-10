import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS, NORTH_AREAS } from "../lib/north";

export const metadata = pageMetadata(
  "/montgomery-county/",
  "Sub-Zero Repair Montgomery County TX | Conroe, Magnolia, Spring",
  "Sub-Zero repair in Conroe, Magnolia, Montgomery, Spring and The Woodlands. ZIPs 77301-77306, 77354-77356, 77373-77389. $120 diagnostic, no travel fee."
);

const ZIPS = ["77301", "77302", "77303", "77304", "77305", "77306", "77316", "77354", "77355", "77356", "77373", "77374", "77375", "77376", "77377", "77378", "77379", "77380", "77381", "77382", "77383", "77384", "77385", "77386", "77387", "77388", "77389"];

const data: CityData = {
  city: "Montgomery County",
  h1: "Sub-Zero Repair in Montgomery County, TX",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers north of Houston: Conroe, Magnolia, Montgomery, Spring and The Woodlands. The diagnostic visit is $120 and is applied toward the work if you go ahead with the repair. There is no travel fee, so the price is the same as anywhere else in our service area. Use the table below to find your ZIP code and your city page.",
  photo: "/IMG_3085.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Montgomery County TX",
  serviceSchema: cityServiceSchemaZips(
    "Montgomery County",
    "/montgomery-county/",
    "Independent Sub-Zero repair specialists serving Conroe, Magnolia, Montgomery, Spring and The Woodlands in Montgomery County, Texas.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Montgomery County", item: "https://werepairsubzero.com/montgomery-county/" },
    ],
  },
  areasHeading: "Cities and ZIP Codes We Serve North of Houston",
  areas: NORTH_AREAS,
  models: OLDER_MODELS,
  faqs: [
    { q: "Which cities north of Houston do you cover?", a: "We cover Conroe, Magnolia, Montgomery, Spring and The Woodlands. Each has its own page with its ZIP codes, linked in the table on this page." },
    { q: "Is there a travel fee for Conroe, Magnolia or Montgomery?", a: "No. $120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "What Sub-Zero models do you repair?", a: "Out-of-warranty Sub-Zero refrigerators and freezers, including older 500, 600 and 700 Series units as well as newer built-in and integrated models. The model table on this page shows the older series and the years Sub-Zero made them." },
    { q: "How do I find my Sub-Zero model number?", a: "It is on the serial tag. On 500 and 600 Series combination units, look inside the refrigerator door near the top hinge. On 700 Series units, look inside the cabinet to the left of the upper drawer." },
    { q: "Is my Sub-Zero still under warranty?", a: "Check with Sub-Zero first if the unit is new. We specialize in out-of-warranty units, and the 500, 600 and 700 Series models listed here were all discontinued years ago." },
    { q: "How do I book?", a: "Use the online booking form or call (346) 413-8813, Monday to Saturday, 8:00 AM to 6:00 PM. A request is not a confirmed appointment until staff call you to confirm." },
  ],
  nearbyLinks: [
    { label: "The Woodlands", href: "/the-woodlands/" },
    { label: "Houston", href: "/houston/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
