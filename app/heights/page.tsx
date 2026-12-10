import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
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
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes do you serve in the Heights?", a: "77007, 77008 and 77009." },
    { q: "Is the diagnostic price different in the Heights?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "My Sub-Zero 600 Series stopped cooling. What should I check first?", a: "Check that the unit has power, that the doors close fully, and that nothing blocks the vents. If it still does not cool, call us. The 600 Series was made from 1996 to 2009 according to Sub-Zero's model timeline, and the technician will diagnose it before quoting any repair." },
    { q: "What model numbers do you repair?", a: "500, 600 and 700 Series units. The table on this page lists the model numbers and the years Sub-Zero made each series." },
    { q: "What is the warranty on a repair?", a: "90 days on labor and 1 year on parts." },
    { q: "Do you also cover Montrose, River Oaks and Memorial?", a: "Yes. See the [Houston hub](/houston/) for central districts and ZIP codes." },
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
