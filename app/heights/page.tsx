import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/heights/",
  "Sub-Zero Repair Heights Houston 77007, 77008, 77009 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in the Heights, Houston (77007, 77008, 77009). 500, 600 and 700 Series. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77007", "77008", "77009"];

const data: CityData = {
  city: "Heights",
  h1: "Sub-Zero Repair in the Heights, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in the Houston Heights and surrounding areas, ZIP codes 77007, 77008 and 77009. The diagnostic visit is $120, applied toward the work if you go ahead with the repair, with no extra charge for the location.",
  photo: "/IMG_2886.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Heights Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Heights",
    "/heights/",
    "Independent Sub-Zero repair specialists serving the Heights in Houston, ZIP codes 77007, 77008 and 77009.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "Heights", item: "https://werepairsubzero.com/heights/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Heights",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Heights").map(({ href, ...rest }) => { void href; return rest; }),
  models: pickModels(["601R", "632", "511", "700TR"]),
  modelsIntro: "Models we repair in the Heights include the 600 Series 601R and 632, the 500 Series 511, and the 700 Series 700TR.",
  faqs: [
    { q: "Which ZIP codes do you serve in the Heights?", a: "77007, 77008 and 77009." },
    { q: "Is the diagnostic price different in the Heights?", a: "$120 in the Heights, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "What is a 601R?", a: "A 600 Series refrigerator-only unit with 19.9 cu ft of storage, made from 1996 to 2009. " },
    { q: "How big is a 632?", a: "A 600 Series unit with 18.9 cu ft of refrigerator space and 9.8 cu ft of freezer space, made from 1996 to 2008." },
    { q: "My 511 stopped cooling. Where do I start?", a: "Check that it has power and the doors close fully, then call us. The 511 was made from 1987 to 1996, and the technician diagnoses it before quoting any repair." },
    { q: "Do you also cover Montrose and River Oaks?", a: "Yes. See the [Montrose](/montrose/) and [River Oaks](/river-oaks/) pages, or the [Houston hub](/houston/)." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "Montrose", href: "/montrose/" },
    { label: "River Oaks", href: "/river-oaks/" },
    { label: "Memorial", href: "/memorial/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
