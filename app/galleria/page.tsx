import { pageMetadata, cityServiceSchemaZips } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";
import { pickModels } from "../lib/north";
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
  models: pickModels(["736TFI", "700TF", "680", "501F"]),
  modelsIntro: "Models we repair in the Galleria and Uptown area include the 700 Series 736TFI and 700TF, the 600 Series 680, and the 500 Series 501F.",
  faqs: [
    { q: "Which ZIP codes do you serve in the Galleria and Uptown area?", a: "77056 and 77057. Part of Greater Uptown also falls in 77024, which is covered on the [Memorial page](/memorial/)." },
    { q: "What is the diagnostic fee in the Galleria area?", a: "$120 in the Galleria area, applied toward the work if the repair proceeds. There is no travel fee." },
    { q: "Do you repair a 736TFI?", a: "Yes. The 736TFI was made from 2009 to 2013. We diagnose first and quote before starting." },
    { q: "What is a 680?", a: "A 600 Series side-by-side with ice and water dispensing, 15.6 cu ft of refrigerator and 8.2 cu ft of freezer, made from 1996 to 2004." },
    { q: "Where is the serial tag on my 700 Series?", a: "Inside the cabinet to the left of the upper drawer. The model number printed there tells you which unit you have." },
    { q: "Do you also cover River Oaks and Tanglewood?", a: "Yes. See the [River Oaks](/river-oaks/) and [Tanglewood](/tanglewood/) pages, or the [Houston hub](/houston/)." },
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
