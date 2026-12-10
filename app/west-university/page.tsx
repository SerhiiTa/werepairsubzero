import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/west-university/",
  "Sub-Zero Repair West University Place, Rice Area 77005 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in West University Place and the Rice area (77005). 500, 600 and 700 Series. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77005"];

const data: CityData = {
  city: "West University and Rice",
  h1: "Sub-Zero Repair in West University Place and the Rice Area",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in West University Place and the Rice University area, ZIP code 77005. The diagnostic visit is $120, applied toward the work if you go ahead with the repair, and there is no travel fee.",
  photo: "/IMG_5562.jpeg",
  photoAlt: "Sub-Zero refrigerator repair West University and Rice Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "West University and Rice",
    "/west-university/",
    "Independent Sub-Zero repair specialists serving West University Place and the Rice area of Houston, ZIP code 77005.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "West University and Rice", item: "https://werepairsubzero.com/west-university/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in West University and Rice",
  areas: CENTRAL_AREAS.filter((a) => a.name === "West University and Rice").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "What ZIP code do you serve in West U and Rice?", a: "77005. Bellaire, next door, is ZIP 77401 and has its own [page](/bellaire/)." },
    { q: "What does a diagnostic cost in West University?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "My Sub-Zero is a 500 Series. Can it still be repaired?", a: "Sub-Zero made the 500 Series from 1987 to 2003, according to its model timeline. We repair these units case by case: the technician diagnoses it first, and you approve the cost before work begins." },
    { q: "Which older models do you work on?", a: "500 Series (501R, 501F, 511, 532, 542, 550, 561, 590), 600 Series (601R, 601F, 611, 632, 642, 650, 680, 685, 690, 695) and 700 Series (700BR, 700BF, 700BC, 700TR, 700TF, 700TC, 736TR, 736TFI, 736TC), plus newer built-in models." },
    { q: "How long is the repair warranty?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also cover the Museum District, Montrose and River Oaks?", a: "Yes. See the [Houston hub](/houston/) for every central district and its ZIP codes." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "Bellaire", href: "/bellaire/" },
    { label: "River Oaks", href: "/river-oaks/" },
    { label: "Montrose", href: "/montrose/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
