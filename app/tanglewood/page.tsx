import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/tanglewood/",
  "Sub-Zero Repair Tanglewood Houston 77027, 77056 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Tanglewood, Houston (77027, 77056). 500, 600, 700 Series. $120 diagnostic, no travel fee. Call (346) 413-8813."
);

const ZIPS = ["77027", "77056"];

const data: CityData = {
  city: "Tanglewood",
  h1: "Sub-Zero Repair in Tanglewood, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in Tanglewood, ZIP codes 77027 and 77056. The diagnostic visit is $120 and is applied toward the work if you go ahead with the repair. Sealed-system repairs are done by technicians who are EPA 608 certified for refrigerant.",
  photo: "/IMG_2886.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Tanglewood Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Tanglewood",
    "/tanglewood/",
    "Independent Sub-Zero repair specialists serving Tanglewood in Houston, ZIP codes 77027 and 77056.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "Tanglewood", item: "https://werepairsubzero.com/tanglewood/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Tanglewood",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Tanglewood").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes do you serve in Tanglewood?", a: "77027 and 77056. These ZIP codes are shared with the [River Oaks area](/river-oaks/) and the [Galleria](/galleria/)." },
    { q: "What does a diagnostic cost in Tanglewood?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Can you repair a 700 Series or 736TC unit?", a: "Yes. The 700 Series was made from 1994 to 2015 and the 736TC from 2004 to 2014, according to Sub-Zero's model timelines. Our [736TC case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) shows a real sealed-system repair on a pair of these." },
    { q: "What if only the freezer section stops cooling?", a: "It can be a fan, a defrost problem, a control, or the sealed system. The technician diagnoses it first and quotes the repair before starting." },
    { q: "What warranty comes with the repair?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also serve Memorial and River Oaks?", a: "Yes. See the [Houston hub](/houston/) for every central district and its ZIP codes." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "River Oaks", href: "/river-oaks/" },
    { label: "Galleria", href: "/galleria/" },
    { label: "Memorial", href: "/memorial/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
