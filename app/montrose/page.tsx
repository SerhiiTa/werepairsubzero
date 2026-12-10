import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/montrose/",
  "Sub-Zero Repair Montrose Houston 77006 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in Montrose, Houston (77006, part of 77019). 500, 600 and 700 Series. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77006", "77019"];

const data: CityData = {
  city: "Montrose",
  h1: "Sub-Zero Repair in Montrose, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in Montrose, mostly ZIP code 77006, with a part of the neighborhood in 77019. The diagnostic visit is $120 and is applied toward the work if you go ahead with the repair.",
  photo: "/IMG_5910.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Montrose Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Montrose",
    "/montrose/",
    "Independent Sub-Zero repair specialists serving Montrose in Houston, ZIP codes 77006 and part of 77019.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "Montrose", item: "https://werepairsubzero.com/montrose/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Montrose",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Montrose").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes do you serve in Montrose?", a: "Mostly 77006. A part of Montrose is in 77019, which is also covered; see the [River Oaks page](/river-oaks/)." },
    { q: "Does the diagnostic cost more in Montrose?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Can you repair an older 500 Series Sub-Zero?", a: "Yes, case by case. Sub-Zero made the 500 Series from 1987 to 2003, according to its model timeline. The technician diagnoses it first, and you approve the repair cost before work begins." },
    { q: "What are common reasons a Sub-Zero stops cooling?", a: "The cause can be a fan, a defrost problem, a control, or the sealed system. That is why the diagnostic comes first: it tells us which one it is before anyone quotes a repair." },
    { q: "Where is the model number on my unit?", a: "On the serial tag: inside the refrigerator door near the top hinge on 500 and 600 Series combination units, and inside the cabinet to the left of the upper drawer on 700 Series units." },
    { q: "Do you also cover the Heights, Midtown and the Museum District?", a: "Yes. See the [Houston hub](/houston/) for every central district and its ZIP codes." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "Heights", href: "/heights/" },
    { label: "River Oaks", href: "/river-oaks/" },
    { label: "West U and Rice", href: "/west-university/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
