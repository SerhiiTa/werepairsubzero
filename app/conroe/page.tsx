import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels, NORTH_AREAS } from "../lib/north";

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
  models: pickModels(["532", "601R", "736TC"]),
  modelsIntro: "Models we repair in Conroe include the 500 Series 532, the 600 Series 601R, and the 700 Series 736TC.",
  faqs: [
    { q: "Which Conroe ZIP codes do you serve?", a: "77301, 77302, 77303, 77304, 77305 and 77306." },
    { q: "Do you charge extra to come to Conroe?", a: "$120 in Conroe, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "What is a 532?", a: "A 500 Series side-by-side with 18.8 cu ft of refrigerator and 11.2 cu ft of freezer, made from 1987 to 1996." },
    { q: "What does a 736TC repair involve?", a: "The 736TC, made from 2004 to 2014, has separate sealed systems for the refrigerator and the freezer. Read our [real 736TC repair case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/)." },
    { q: "How soon can a technician come to Conroe?", a: "Call (346) 413-8813, Monday to Saturday, 8:00 AM to 6:00 PM, and we tell you the earliest visit for your ZIP. A request is confirmed only after staff call you." },
    { q: "Do you also serve Magnolia, Montgomery and The Woodlands?", a: "Yes. See the [Montgomery County hub](/montgomery-county/)." },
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
