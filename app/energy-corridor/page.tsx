import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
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
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes do you serve in the Energy Corridor?", a: "77077 and 77079. ZIP code 77079 also covers part of Memorial; see the [Memorial page](/memorial/)." },
    { q: "What is the diagnostic fee in the Energy Corridor?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Which Sub-Zero models do you repair here?", a: "500 Series (501R, 501F, 511, 532, 542, 550, 561, 590), 600 Series (601R, 601F, 611, 632, 642, 650, 680, 685, 690, 695) and 700 Series (700BR, 700BF, 700BC, 700TR, 700TF, 700TC, 736TR, 736TFI, 736TC), plus newer built-in models." },
    { q: "My Sub-Zero is an older 600 Series. Is it worth repairing?", a: "It depends on the fault. Sub-Zero made the 600 Series from 1996 to 2009, according to its model timeline. The technician diagnoses the unit first and quotes the repair before any work starts, so you can compare that cost with replacing it." },
    { q: "How do I find my model number?", a: "On the serial tag. On 500 and 600 Series combination units it is inside the refrigerator door near the top hinge. On 700 Series units it is inside the cabinet to the left of the upper drawer." },
    { q: "Do you also serve Memorial, Katy and the Galleria?", a: "Yes. See the [Houston hub](/houston/) for central districts, and the [Katy page](/katy/) for Katy." },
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
