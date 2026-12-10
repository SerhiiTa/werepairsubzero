import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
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
  models: pickModels(["642", "542", "685", "736TR"]),
  modelsIntro: "Models we repair in Montrose include the 600 Series 642 and 685, the 500 Series 542, and the 700 Series 736TR.",
  faqs: [
    { q: "Which ZIP codes do you serve in Montrose?", a: "Mostly 77006. A part of Montrose is in 77019, which is also covered; see the [River Oaks page](/river-oaks/)." },
    { q: "Does the diagnostic cost more in Montrose?", a: "$120 in Montrose, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "What is the difference between a 642 and a 685?", a: "Both are 600 Series units. The 642 was made from 1996 to 2008 with 16.2 cu ft of refrigerator space. The 685 was made from 2004 to 2008 with 15.6 cu ft." },
    { q: "Does the 542 have a lot of freezer space?", a: "It has 9.2 cu ft of freezer next to 16 cu ft of refrigerator, according to Sub-Zero's capacity chart. It was made from 1987 to 1996." },
    { q: "What should I know about a 736TR?", a: "It is a 700 Series 736 Designer model made from 2006 to 2013. We repair it after a diagnostic and quote before starting." },
    { q: "Do you also cover the Heights and Midtown?", a: "Yes. See the [Heights](/heights/) and [Midtown](/midtown/) pages, or the [Houston hub](/houston/)." },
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
