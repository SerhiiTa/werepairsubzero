import { pageMetadata, cityServiceSchema } from "../lib/seo";
import CityPageClient from "../components/CityPageClient";
import type { CityData } from "../components/CityPageClient";

export const metadata = pageMetadata(
  "/sugar-land/",
  "Sub-Zero Repair in Sugar Land, TX | Local Independent Specialist",
  "Sub-Zero refrigerator repair in Sugar Land, TX by a local independent specialist. First Colony, Telfair, Riverstone, New Territory, Richmond. $120 diagnostic applied to repair. Call (346) 413-8813."
);

const data: CityData = {
  city: "Sugar Land",
  h1: "Sub-Zero Repair in Sugar Land, TX",
  intro:
    "Sugar Land's upscale communities — First Colony, Telfair, Riverstone, and New Territory — are known for high-end kitchen appliances including Sub-Zero refrigerators and freezers. Sub-Zero repair in Sugar Land is done by Serhii, an independent Sub-Zero specialist who works in Sugar Land, Richmond, Fulshear and Katy, so the technician who diagnoses your unit works close to your home.",
  photo: "/IMG_2886.jpeg",
  photoAlt: "Sub-Zero refrigerator repair Sugar Land TX",
  serviceSchema: cityServiceSchema(
    "Sugar Land",
    "/sugar-land/",
    "Independent Sub-Zero repair specialists serving Sugar Land TX — First Colony, Telfair, Riverstone, New Territory, and Fort Bend County."
  ),
  breadcrumbSchema: {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://werepairsubzero.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://werepairsubzero.com/#service-areas" },
      { "@type": "ListItem", position: 3, name: "Sugar Land", item: "https://werepairsubzero.com/sugar-land/" },
    ],
  },
  faqs: [
    { q: "Who repairs Sub-Zero refrigerators in Sugar Land?", a: "Serhii, an independent Sub-Zero repair specialist, covers Sugar Land, Richmond, Fulshear, Katy and Memorial. We are a group of independent specialists who each work in their own part of the Houston area, and we repair Sub-Zero only. See [our team](/about/#team)." },
    { q: "Do you serve First Colony in Sugar Land?", a: "Yes — First Colony, Telfair, Riverstone, and New Territory are all within our Sugar Land service area. We're in these communities regularly." },
    { q: "Which Sugar Land ZIP codes do you cover?", a: "We serve 77478 and 77479 (Sugar Land proper), as well as surrounding Fort Bend County communities including Missouri City and Stafford." },
    { q: "Do you service Telfair and Riverstone?", a: "Yes. Both Telfair and Riverstone have high concentrations of Sub-Zero appliances in custom and semi-custom homes. Our technicians service them regularly." },
    { q: "Can I get same-day repair in Sugar Land?", a: "Usually yes — we serve Sugar Land Monday through Saturday with same-day availability most days. Call early in the morning for the best chance." },
    { q: "What's the diagnostic fee for Sugar Land customers?", a: "$120, applied toward the work if the repair is performed. No surcharge for Fort Bend County locations — same pricing as Houston proper." },
    { q: "Do you cover the broader Fort Bend County area?", a: "Yes. In addition to Sugar Land, we service Missouri City, Stafford, Sienna Plantation, and other Fort Bend County communities." },
    { q: "What Sub-Zero models are most common in Sugar Land?", a: "We see a lot of Sub-Zero PRO 48 and Classic 36 built-ins in Sugar Land's custom homes, along with undercounter wine units and integrated columns." },
    { q: "Do you serve New Territory in Sugar Land?", a: "Yes. New Territory is part of our regular Sugar Land service area. Same pricing, same same-day availability as First Colony or Telfair." },
  ],
  cases: [{ title: "Sub-Zero refrigerator too cold and freezing food: a control board repair in Sugar Land 77498", href: "/repairs/sub-zero-632-refrigerator-overcooling-control-board-sugar-land-77498/" }],
  nearbyLinks: [
    { label: "Houston", href: "/houston/" },
    { label: "Katy", href: "/katy/" },
    { label: "Bellaire", href: "/bellaire/" },
  ],
};

export default function SugarLandPage() {
  return <CityPageClient data={data} />;
}
