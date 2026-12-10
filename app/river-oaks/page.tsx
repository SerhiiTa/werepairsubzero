import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
import { CENTRAL_AREAS } from "../lib/central";

export const metadata = pageMetadata(
  "/river-oaks/",
  "Sub-Zero Repair River Oaks Houston 77019, 77027 | WeRepairSubZero.com",
  "Sub-Zero refrigerator repair in River Oaks, Houston (77019, 77027). 500, 600 and 700 Series models. $120 diagnostic, no travel fee. (346) 413-8813."
);

const ZIPS = ["77019", "77027"];

const data: CityData = {
  city: "River Oaks",
  h1: "Sub-Zero Repair in River Oaks, Houston",
  intro:
    "We repair out-of-warranty Sub-Zero refrigerators and freezers in the River Oaks area of Houston, ZIP codes 77019 and 77027. The diagnostic visit is $120 and is applied toward the work if you go ahead with the repair. That includes sealed-system repairs on integrated and over-and-under models, handled by technicians who are EPA 608 certified for refrigerant.",
  photo: "/IMG_5215.jpeg",
  photoAlt: "Sub-Zero refrigerator repair River Oaks Houston TX",
  serviceSchema: cityServiceSchemaZips(
    "River Oaks",
    "/river-oaks/",
    "Independent Sub-Zero repair specialists serving the River Oaks area of Houston, ZIP codes 77019 and 77027.",
    ZIPS
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Houston", item: "https://werepairsubzero.com/houston/" },
      { "@type": "ListItem", position: 4, name: "River Oaks", item: "https://werepairsubzero.com/river-oaks/" },
    ],
  },
  areasHeading: "ZIP Codes We Serve in River Oaks",
  areas: CENTRAL_AREAS.filter((a) => a.name === "River Oaks").map(({ href, ...rest }) => { void href; return rest; }),
  models: pickModels(["736TC", "700TC", "695", "561"]),
  modelsIntro: "Models we repair in River Oaks include the 700 Series 736TC and 700TC, and the older 600 Series 695 and 500 Series 561.",
  faqs: [
    { q: "Which ZIP codes count as River Oaks?", a: "77019 and 77027. Part of Montrose is also in 77019; see the [Montrose page](/montrose/)." },
    { q: "What does a diagnostic cost in River Oaks?", a: "$120 in River Oaks, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "Do you repair integrated 736TC units?", a: "Yes. The 736TC was made from 2004 to 2014 and has separate sealed systems for the refrigerator and the freezer. Our [736TC repair case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) shows a real sealed-system job on a pair of them." },
    { q: "My 561 is a side-by-side. Is it still repairable?", a: "Yes, case by case. The 561 was made from 1987 to 2003. The technician diagnoses it first and you approve the cost before work starts." },
    { q: "What if both the refrigerator and the freezer warm up?", a: "The cause can be a fan, a defrost problem, a control, or the sealed system. The diagnostic finds which one before anyone quotes a repair." },
    { q: "Do you also work near Tanglewood and the Galleria?", a: "Yes. See the [Tanglewood](/tanglewood/) and [Galleria](/galleria/) pages, or the [Houston hub](/houston/)." },
  ],
  nearbyLinks: [
    { label: "Houston hub", href: "/houston/" },
    { label: "Montrose", href: "/montrose/" },
    { label: "Memorial", href: "/memorial/" },
    { label: "Heights", href: "/heights/" },
    { label: "Repair cases", href: "/repairs/" },
  ],
};

export default function Page() {
  return <CityPageClient data={data} />;
}
