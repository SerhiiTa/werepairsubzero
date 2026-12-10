import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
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
  models: pickModels(["736TC", "690", "511", "700TF"]),
  modelsIntro: "Models we repair in Tanglewood include the 700 Series 736TC and 700TF, the 600 Series 690, and the 500 Series 511.",
  faqs: [
    { q: "Which ZIP codes do you serve in Tanglewood?", a: "77027 and 77056. These ZIP codes are shared with the [River Oaks area](/river-oaks/) and the [Galleria](/galleria/)." },
    { q: "What does a diagnostic cost in Tanglewood?", a: "$120 in Tanglewood, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "My 736TC has two compressors per unit. Is that normal?", a: "The 736TC has separate sealed systems for the refrigerator and the freezer, so yes. Our [736TC case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) shows a real repair on a pair of them." },
    { q: "How old is a 690?", a: "The 690 was made from 1996 to 2004, according to Sub-Zero's model timeline." },
    { q: "What if only the freezer stops cooling?", a: "It can be a fan, a defrost problem, a control, or the sealed system. The diagnostic finds which, and the technician quotes before starting." },
    { q: "Do you also serve Memorial and River Oaks?", a: "Yes. See the [Memorial](/memorial/) and [River Oaks](/river-oaks/) pages, or the [Houston hub](/houston/)." },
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
