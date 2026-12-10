import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels, NORTH_AREAS } from "../lib/north";

export const metadata = pageMetadata(
  "/montgomery/",
  "Sub-Zero Repair Montgomery TX 77316, 77356 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Montgomery, TX (77316, 77356). Older 500, 600 and 700 Series models. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77316", "77356"];

const data: CityData = {
  city: "Montgomery",
  h1: "Sub-Zero Repair in Montgomery, TX",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in Montgomery, Texas, ZIP codes 77316 and 77356. The diagnostic visit is $120 and is applied toward the work if you go ahead with the repair. It is the same price we charge in Houston, with no travel fee.",
  photo: "/IMG_3085.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Montgomery TX",
  serviceSchema: cityServiceSchemaZips(
    "Montgomery",
    "/montgomery/",
    "Independent Sub-Zero repair specialists serving Montgomery, TX, ZIP codes 77316 and 77356.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Montgomery County", item: "https://werepairsubzero.com/montgomery-county/" },
      { "@type": "ListItem", position: 4, name: "Montgomery", item: "https://werepairsubzero.com/montgomery/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Montgomery",
  areas: NORTH_AREAS.filter((a) => a.name === "Montgomery").map(({ href, ...rest }) => { void href; return rest; }),
  models: pickModels(["511", "690", "700BF"]),
  modelsIntro: "Models we repair in Montgomery include the 500 Series 511, the 600 Series 690, and the 700 Series 700BF.",
  faqs: [
    { q: "Which Montgomery ZIP codes are in your service area?", a: "77316 and 77356." },
    { q: "Do you charge more for Montgomery than for Houston?", a: "$120 in Montgomery, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "Can a 511 still be repaired?", a: "Yes, case by case. The 511 was made from 1987 to 1996. The technician diagnoses it first and you approve the repair cost before work begins." },
    { q: "What if I do not know my model number?", a: "Look at the serial tag, or describe the unit when you call and we will help you identify it." },
    { q: "Which days and hours do you work?", a: "Monday to Saturday, 8:00 AM to 6:00 PM. Call (346) 413-8813 or use the booking form." },
    { q: "Do you also serve Conroe, Magnolia and The Woodlands?", a: "Yes. See the [Montgomery County hub](/montgomery-county/)." },
  ],
  nearbyLinks: [
    { label: "Montgomery County hub", href: "/montgomery-county/" },
    { label: "Conroe", href: "/conroe/" },
    { label: "Magnolia", href: "/magnolia/" },
    { label: "The Woodlands", href: "/the-woodlands/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
