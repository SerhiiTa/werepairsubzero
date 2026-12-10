import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS, NORTH_AREAS } from "../lib/north";

export const metadata = pageMetadata(
  "/spring/",
  "Sub-Zero Repair Spring TX 77373-77379 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Spring, TX (77373-77379). Older 500, 600 and 700 Series models. $120 diagnostic, no travel fee. Call (346) 413-8813."
);

const ZIPS = ["77373", "77374", "77375", "77376", "77377", "77378", "77379"];

const data: CityData = {
  city: "Spring",
  h1: "Sub-Zero Repair in Spring, TX",
  intro:
    "Spring is just north of Houston along I-45, and we repair out-of-warranty Sub-Zero refrigerators and freezers in ZIP codes 77373 through 77379. The diagnostic visit is $120, applied toward the work if you go ahead with the repair, and the price is the same as in Houston with no travel fee.",
  photo: "/IMG_3085.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Spring TX",
  serviceSchema: cityServiceSchemaZips(
    "Spring",
    "/spring/",
    "Independent Sub-Zero repair specialists serving Spring, TX, ZIP codes 77373 to 77379.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Montgomery County", item: "https://werepairsubzero.com/montgomery-county/" },
      { "@type": "ListItem", position: 4, name: "Spring", item: "https://werepairsubzero.com/spring/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Spring",
  areas: NORTH_AREAS.filter((a) => a.name === "Spring").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "Which Spring ZIP codes do you cover?", a: "77373 through 77379. ZIP codes 77388 and 77389 are covered as well; see the Woodlands page." },
    { q: "Is the price different in Spring than in Houston?", a: "No. $120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "What older Sub-Zero models do you repair in Spring?", a: "500 Series, 600 Series and 700 Series units. The model table on this page lists the model numbers and the years Sub-Zero made each series." },
    { q: "My 700 Series has two compressors. Is that normal?", a: "Some integrated 700 Series models, such as the 736TC, use separate sealed systems for the refrigerator and the freezer, so one unit can have more than one compressor. Our [736TC case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) shows a job on a pair of these." },
    { q: "Is the repair guaranteed?", a: "Yes: 90 days on labor and 1 year on parts." },
    { q: "Do you also serve Conroe, Magnolia, Montgomery and The Woodlands?", a: "Yes. See the [Montgomery County hub](/montgomery-county/) for every city and ZIP code we cover north of Houston." },
  ],
  nearbyLinks: [
    { label: "Montgomery County hub", href: "/montgomery-county/" },
    { label: "The Woodlands", href: "/the-woodlands/" },
    { label: "Houston", href: "/houston/" },
    { label: "Conroe", href: "/conroe/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
