import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { OLDER_MODELS } from "../lib/north";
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
  models: OLDER_MODELS,
  faqs: [
    { q: "Which ZIP codes count as River Oaks?", a: "77019 and 77027. A part of Montrose is also in 77019; see the [Montrose page](/montrose/)." },
    { q: "What is the diagnostic fee in River Oaks?", a: "$120, applied toward the work if the repair proceeds. The price is the same everywhere in our service area, with no travel fee." },
    { q: "Can you repair a 700 Series or 736TC integrated unit?", a: "Yes. The 700 Series was made from 1994 to 2015 and the 736TC from 2004 to 2014, according to Sub-Zero's model timelines. The 736TC has separate sealed systems for the refrigerator and the freezer. Our [736TC repair case](/repairs/sub-zero-sealed-systems-cross-connected-cypress-77429/) shows what a sealed-system job on these units looks like." },
    { q: "What if the refrigerator and the freezer both stop cooling?", a: "The cause is not always the same: it can be a fan, a defrost problem, a control, or the sealed system. The technician diagnoses it first and quotes the repair before any work starts." },
    { q: "Where is the model number on my Sub-Zero?", a: "On the serial tag. On 500 and 600 Series combination units it is inside the refrigerator door near the top hinge. On 700 Series units it is inside the cabinet to the left of the upper drawer." },
    { q: "Do you serve nearby Memorial, Montrose and the Galleria?", a: "Yes. See the [Houston hub](/houston/) for central Houston districts and their ZIP codes." },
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
