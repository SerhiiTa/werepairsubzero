import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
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
  models: pickModels(["550", "532", "611", "700BC"]),
  modelsIntro: "Models we repair around West U and Rice include the 500 Series 550 and 532, the 600 Series 611, and the 700 Series 700BC.",
  faqs: [
    { q: "What ZIP code do you serve in West U and Rice?", a: "77005. Bellaire, next door, is ZIP 77401 and has its own [page](/bellaire/)." },
    { q: "What does a diagnostic cost in West University?", a: "$120 in West University, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "Is there a safety notice for the 550?", a: "In 1994 the U.S. Consumer Product Safety Commission announced that Sub-Zero would inspect model 550 and 501 units installed between June 1989 and December 1992 because they could tip over. If you have one of those, contact Sub-Zero about it." },
    { q: "What is the difference between a 532 and a 550?", a: "The 532 is a side-by-side with 18.8 cu ft of refrigerator and 11.2 cu ft of freezer space. The 550 is a bottom-freezer unit with 15.7 and 6.4 cu ft. Both are 500 Series units made from 1987 to 1996." },
    { q: "Can a 611 freezer drawer be repaired?", a: "Yes. The 611 is an over-and-under with a full-extension freezer drawer, made from 1996 to 2008. We diagnose first and quote before starting." },
    { q: "Do you also cover Midtown and the Museum District?", a: "Yes. See the [Midtown page](/midtown/) or the [Houston hub](/houston/)." },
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
