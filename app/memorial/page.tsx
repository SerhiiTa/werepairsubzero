import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/memorial/",
  "Sub-Zero Repair Memorial Houston TX 77024, 77079 | WeRepairSubZero.com",
  "Sub-Zero repair in Memorial, Houston TX. Serving Memorial Villages, Tanglewood, Spring Branch. Independent certified specialists. Call (346) 413-8813."
);

const data: CityData = {
  city: "Memorial",
  h1: "Sub-Zero Repair in Memorial, Houston TX",
  intro:
    "The Memorial area — encompassing the six Memorial Villages, Tanglewood, and Spring Branch — is one of Houston's most prestigious residential corridors. Homes here regularly feature Sub-Zero built-in refrigerators, wine storage units, and undercounter freezers. Our technicians know this area well and provide expert service with fair, transparent pricing.",
  photo: "/IMG_5562.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Memorial Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "Memorial",
    "/memorial/",
    "Independent Sub-Zero repair specialists serving Memorial Houston — six Memorial Villages, Tanglewood, and Spring Branch.",
    ["77024", "77079"]
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Memorial", item: "https://werepairsubzero.com/memorial/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in Memorial",
  areas: CENTRAL_AREAS.filter((a) => a.name === "Memorial").map(({ href, ...rest }) => { void href; return rest; }),
  models: pickModels(["700TC", "695", "501F", "632"]),
  modelsIntro: "Models we repair in Memorial include the 700 Series 700TC, the 600 Series 695 and 632, and the 500 Series 501F.",
  faqs: [
    { q: "Do you serve all six Memorial Villages?", a: "Yes — Hunters Creek, Piney Point, Bunker Hill, Spring Valley, Hedwig Village, and Hilshire Village are all within our service area. We work in these communities every week." },
    { q: "What about Hunters Creek Village?", a: "Yes. Hunters Creek is one of the most active areas for Sub-Zero repair in our network. Many homes there feature built-in Sub-Zero refrigeration." },
    { q: "Do you service Piney Point and Bunker Hill?", a: "Yes. Both Piney Point Village and Bunker Hill Village have high concentrations of custom homes with Sub-Zero appliances. We service them regularly." },
    { q: "Do you serve the Tanglewood neighborhood?", a: "Yes — Tanglewood, between the Galleria and Memorial, is within our regular service area. We're in the neighborhood frequently." },
    { q: "Which Spring Branch ZIP codes do you cover?", a: "We serve 77055 (Spring Branch Central), 77080 (Spring Branch West), and 77043 — our own office ZIP near the Energy Corridor." },
    { q: "Can I get same-day repair in the Memorial area?", a: "Yes. The Memorial corridor is one of our most frequently served areas — same-day availability is common Monday through Saturday." },
    { q: "What's the diagnostic fee in the Memorial area?", a: "$120, applied toward the work if the repair proceeds. No mileage surcharge for any Memorial Villages or surrounding neighborhoods — same pricing throughout." },
    { q: "Do you service Hedwig Village and Hilshire Village?", a: "Yes. Both smaller Memorial Villages are within our service area. Same pricing and same-day availability as the larger villages." },
  ],
  nearbyLinks: [
    { label: "Houston", href: "/houston/" },
    { label: "Katy", href: "/katy/" },
    { label: "Bellaire", href: "/bellaire/" },
    { label: "Galleria and Uptown", href: "/galleria/" },
    { label: "River Oaks", href: "/river-oaks/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function MemorialPage() {
  return <CityPageClient data={data} />;
}
