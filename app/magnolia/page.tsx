import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS, NORTH_AREAS } from "../lib/north";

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
  models: OLDER_MODELS,
  faqs: [
    { q: "What ZIP codes do you serve in Magnolia?", a: "77354 and 77355." },
    { q: "Is there a travel charge for Magnolia?", a: "No. $120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "My Sub-Zero is a 600 Series. Is it worth repairing?", a: "It depends on the fault. Sub-Zero made the 600 Series from 1996 to 2009, according to its own model timeline. The technician diagnoses the unit first and quotes the repair before any work starts, so you can compare that cost with replacing the unit." },
    { q: "Which older Sub-Zero models do you service?", a: "500 Series (501R, 501F, 511, 532, 542, 550, 561, 590), 600 Series (601R, 601F, 611, 632, 642, 650, 680, 685, 690, 695) and 700 Series (700BR, 700BF, 700BC, 700TR, 700TF, 700TC, 736TR, 736TFI, 736TC), plus newer built-in models." },
    { q: "What warranty comes with the repair?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also serve The Woodlands, Conroe and Montgomery?", a: "Yes. See the [Montgomery County hub](/montgomery-county/) for every city and ZIP code we cover north of Houston." },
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
