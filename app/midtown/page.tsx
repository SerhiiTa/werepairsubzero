import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/midtown/",
  "Sub-Zero Repair Midtown, Museum District Houston 77002, 77004 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Midtown and the Museum District, Houston (77002, 77004). 500, 600, 700 Series. $120 diagnostic, no travel fee."
);

const ZIPS = ["77002", "77004"];

const data: CityData = {
  city: "Midtown and Museum District",
  h1: "Sub-Zero Repair in Midtown and the Museum District, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in Midtown and the Museum District, ZIP codes 77002 and 77004. The diagnostic visit is $120, applied toward the work if you go ahead with the repair, and there is no extra charge for the location.",
  photo: "/IMG_3558.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Midtown and Museum District Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Midtown and Museum District",
    "/midtown/",
    "Independent Sub-Zero repair specialists serving Midtown and the Museum District in Houston, ZIP codes 77002 and 77004.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "Midtown and Museum District", item: "https://werepairsubzero.com/midtown/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Midtown and Museum District",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Museum District and Midtown").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes do you serve in Midtown and the Museum District?", a: "77002 and 77004. Part of Midtown also falls in 77006; see the [Montrose page](/montrose/)." },
    { q: "What does the diagnostic cost in Midtown?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Do you repair Sub-Zero units in condos and townhomes?", a: "Yes. We repair the unit itself, whatever the building. When you book, tell us the floor and any delivery or parking rules in your building so the technician can plan the visit." },
    { q: "Which older Sub-Zero models do you service?", a: "500 Series (501R, 501F, 511, 532, 542, 550, 561, 590), 600 Series (601R, 601F, 611, 632, 642, 650, 680, 685, 690, 695) and 700 Series (700BR, 700BF, 700BC, 700TR, 700TF, 700TC, 736TR, 736TFI, 736TC), plus newer built-in models." },
    { q: "What is the warranty on a repair?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also cover Montrose, the Heights and West University?", a: "Yes. See the [Houston hub](/houston/) for every central district and its ZIP codes." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "Montrose", href: "/montrose/" },
    { label: "Heights", href: "/heights/" },
    { label: "West U and Rice", href: "/west-university/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
