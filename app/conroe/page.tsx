import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS, NORTH_AREAS } from "../lib/north";

export const metadata = pageMetadata(
  "/conroe/",
  "Sub-Zero Repair Conroe TX 77301-77306 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Conroe, TX (77301-77306). Older 500, 600 and 700 Series models. $120 diagnostic, no travel fee. Call (346) 413-8813."
);

const ZIPS = ["77301", "77302", "77303", "77304", "77305", "77306"];

const data: CityData = {
  city: "Conroe",
  h1: "Sub-Zero Repair in Conroe, TX",
  intro:
    "Conroe is the county seat of Montgomery County, and we repair out-of-warranty Sub-Zero refrigerators and freezers in all Conroe ZIP codes, 77301 through 77306. The diagnostic visit is $120, applied toward the work if you go ahead with the repair, and there is no extra charge for the drive from Houston.",
  photo: "/IMG_3085.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Conroe TX",
  serviceSchema: cityServiceSchemaZips(
    "Conroe",
    "/conroe/",
    "Independent Sub-Zero repair specialists serving Conroe, TX, ZIP codes 77301 to 77306.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Montgomery County", item: "https://werepairsubzero.com/montgomery-county/" },
      { "@type": "ListItem", position: 4, name: "Conroe", item: "https://werepairsubzero.com/conroe/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Conroe",
  areas: NORTH_AREAS.filter((a) => a.name === "Conroe").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "Which Conroe ZIP codes do you serve?", a: "77301, 77302, 77303, 77304, 77305 and 77306. The Woodlands ZIP codes 77384 and 77385 are also in our service area; see the Woodlands page." },
    { q: "Do you charge extra to come to Conroe?", a: "No. $120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Can you repair an older Sub-Zero 500 or 600 Series in Conroe?", a: "Yes. The 500 Series (models such as 532, 550 and 561) was made from 1987 to 2003, and the 600 Series (601R, 611, 632, 650, 685, 690 and others) from 1996 to 2009, according to Sub-Zero's model timelines. We repair them when parts and a sound sealed system make the repair worthwhile, and the technician tells you the cost before starting." },
    { q: "What does a 700 Series or 736TC repair involve?", a: "The 736TC is an integrated over-and-under model with separate sealed systems for the refrigerator and the freezer. Read our [real 736TC repair case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) to see what that looks like on a real job." },
    { q: "How soon can a technician come to Conroe?", a: "Call (346) 413-8813, Monday to Saturday, 8:00 AM to 6:00 PM, and we will tell you the earliest visit available for your ZIP. A booking request is confirmed only after staff call you." },
    { q: "Do you also serve nearby Magnolia, Montgomery and The Woodlands?", a: "Yes. See the [Montgomery County hub](/montgomery-county/) for all cities and ZIP codes north of Houston." },
  ],
  nearbyLinks: [
    { label: "Montgomery County hub", href: "/montgomery-county/" },
    { label: "Montgomery", href: "/montgomery/" },
    { label: "Magnolia", href: "/magnolia/" },
    { label: "The Woodlands", href: "/the-woodlands/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
