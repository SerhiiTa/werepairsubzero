import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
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
  models: pickModels(["590", "690", "700BF", "501R"]),
  modelsIntro: "Models we repair in Midtown and the Museum District include the 500 Series 590 and 501R, the 600 Series 690, and the 700 Series 700BF.",
  faqs: [
    { q: "Which ZIP codes do you serve in Midtown and the Museum District?", a: "77002 and 77004. Part of Midtown also falls in 77006; see the [Montrose page](/montrose/)." },
    { q: "What does the diagnostic cost in Midtown?", a: "$120 in Midtown, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "Do you repair Sub-Zero units in condos and townhomes?", a: "Yes. When you book, tell us the floor and any delivery or parking rules in your building so the technician can plan the visit." },
    { q: "What is a 690?", a: "A 600 Series side-by-side with ice and water dispensing, 18.2 cu ft of refrigerator and 9.8 cu ft of freezer, made from 1996 to 2004." },
    { q: "What is a 501R?", a: "A 500 Series refrigerator-only unit with 20 cu ft of storage, made from 1987 to 1996." },
    { q: "Do you also cover Montrose and the Heights?", a: "Yes. See the [Montrose](/montrose/) and [Heights](/heights/) pages, or the [Houston hub](/houston/)." },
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
