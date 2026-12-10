import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/galleria/",
  "Sub-Zero Repair Galleria, Uptown Houston 77056, 77057 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in the Galleria and Uptown area, Houston (77056, 77057). 500, 600, 700 Series. $120 diagnostic, no travel fee."
);

const ZIPS = ["77056", "77057"];

const data: CityData = {
  city: "Galleria and Uptown",
  h1: "Sub-Zero Repair in the Galleria and Uptown, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in the Galleria and Uptown area, ZIP codes 77056 and 77057. The diagnostic visit is $120, applied toward the work if you go ahead with the repair. Sealed-system work is done by technicians who are EPA 608 certified for refrigerant.",
  photo: "/IMG_4368.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Galleria and Uptown Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Galleria and Uptown",
    "/galleria/",
    "Independent Sub-Zero repair specialists serving the Galleria and Uptown area of Houston, ZIP codes 77056 and 77057.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "Galleria and Uptown", item: "https://werepairsubzero.com/galleria/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Galleria and Uptown",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Galleria and Uptown").map(({ href, ...rest }) => { void href; return rest; }),
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes do you serve in the Galleria and Uptown area?", a: "77056 and 77057. Part of Greater Uptown also falls in 77024, which is covered on the [Memorial page](/memorial/)." },
    { q: "What is the diagnostic fee in the Galleria area?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Can you repair a Sub-Zero 736TC or other 700 Series unit?", a: "Yes. The 700 Series was made from 1994 to 2015 and the 736TC from 2004 to 2014, according to Sub-Zero's model timelines. See our [736TC repair case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) for a real sealed-system job on these units." },
    { q: "How do I find my model number?", a: "On the serial tag. On 500 and 600 Series combination units it is inside the refrigerator door near the top hinge. On 700 Series units it is inside the cabinet to the left of the upper drawer." },
    { q: "How long is the repair warranty?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also cover River Oaks, Memorial and Bellaire?", a: "Yes. See the [Houston hub](/houston/) for every central district and its ZIP codes." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "River Oaks", href: "/river-oaks/" },
    { label: "Memorial", href: "/memorial/" },
    { label: "Bellaire", href: "/bellaire/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
