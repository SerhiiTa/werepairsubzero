import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels, NORTH_AREAS } from "../lib/north";

export const metadata = pageMetadata(
  "/magnolia/",
  "Sub-Zero Repair Magnolia TX 77354, 77355 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Magnolia, TX (77354, 77355). Older 500, 600 and 700 Series models. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77354", "77355"];

const data: CityData = {
  city: "Magnolia",
  h1: "Sub-Zero Repair in Magnolia, TX",
  intro:
    "Magnolia sits west of The Woodlands, and we repair out-of-warranty Sub-Zero refrigerators and freezers in ZIP codes 77354 and 77355. The diagnostic visit is $120, applied toward the work if you go ahead, and we do not add a travel fee for Magnolia.",
  photo: "/IMG_3085.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Magnolia TX",
  serviceSchema: cityServiceSchemaZips(
    "Magnolia",
    "/magnolia/",
    "Independent Sub-Zero repair specialists serving Magnolia, TX, ZIP codes 77354 and 77355.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Montgomery County", item: "https://werepairsubzero.com/montgomery-county/" },
      { "@type": "ListItem", position: 4, name: "Magnolia", item: "https://werepairsubzero.com/magnolia/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Magnolia",
  areas: NORTH_AREAS.filter((a) => a.name === "Magnolia").map(({ href, ...rest }) => { void href; return rest; }),
  models: pickModels(["561", "685", "700TC", "501R"]),
  modelsIntro: "Models we repair in Magnolia include the 500 Series 561 and 501R, the 600 Series 685, and the 700 Series 700TC.",
  faqs: [
    { q: "What ZIP codes do you serve in Magnolia?", a: "77354 and 77355." },
    { q: "Is there a travel charge for Magnolia?", a: "$120 in Magnolia, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "My 685 is from the mid-2000s. Is it worth repairing?", a: "It depends on the fault. The 685 was made from 2004 to 2008. The technician diagnoses it first and quotes the repair before any work starts." },
    { q: "What is a 700TC?", a: "A 700 Series unit, made from 1994 to 2015, according to Sub-Zero's model timeline." },
    { q: "What warranty comes with the repair?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also serve The Woodlands, Conroe and Montgomery?", a: "Yes. See the [Montgomery County hub](/montgomery-county/)." },
  ],
  nearbyLinks: [
    { label: "Montgomery County hub", href: "/montgomery-county/" },
    { label: "The Woodlands", href: "/the-woodlands/" },
    { label: "Montgomery", href: "/montgomery/" },
    { label: "Conroe", href: "/conroe/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
