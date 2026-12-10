import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/energy-corridor/",
  "Sub-Zero Repair Energy Corridor Houston 77077, 77079 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in the Energy Corridor, Houston (77077, 77079). 500, 600, 700 Series. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77077", "77079"];

const data: CityData = {
  city: "Energy Corridor",
  h1: "Sub-Zero Repair in the Energy Corridor, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in the Energy Corridor area of west Houston, ZIP codes 77077 and 77079. The diagnostic visit is $120, applied toward the work if you go ahead with the repair, and there is no travel fee.",
  photo: "/IMG_5215.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Energy Corridor Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Energy Corridor",
    "/energy-corridor/",
    "Independent Sub-Zero repair specialists serving the Energy Corridor in west Houston, ZIP codes 77077 and 77079.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "Energy Corridor", item: "https://werepairsubzero.com/energy-corridor/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Energy Corridor",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Energy Corridor").map(({ href, ...rest }) => { void href; return rest; }),
  models: pickModels(["680", "550", "700BC", "601R"]),
  modelsIntro: "Models we repair in the Energy Corridor include the 600 Series 680 and 601R, the 500 Series 550, and the 700 Series 700BC.",
  faqs: [
    { q: "Which ZIP codes do you serve in the Energy Corridor?", a: "77077 and 77079. ZIP 77079 also covers part of Memorial; see the [Memorial page](/memorial/)." },
    { q: "What is the diagnostic fee in the Energy Corridor?", a: "$120 in the Energy Corridor, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "Is a 680 worth repairing?", a: "It depends on the fault. The 680 was made from 1996 to 2004. The technician diagnoses it first and quotes the repair, so you can compare that with replacing the unit." },
    { q: "What is a 550?", a: "A 500 Series bottom-freezer built-in with 15.7 cu ft of refrigerator and 6.4 cu ft of freezer space, made from 1987 to 1996." },
    { q: "What is a 700BC?", a: "A 700 Series unit, made from 2004 to 2013, according to Sub-Zero's model timeline." },
    { q: "Do you also serve Katy and Memorial?", a: "Yes. See the [Katy page](/katy/), the [Memorial page](/memorial/) and the [Houston hub](/houston/)." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "Memorial", href: "/memorial/" },
    { label: "Katy", href: "/katy/" },
    { label: "Galleria", href: "/galleria/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
