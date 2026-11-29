// Real repair cases. To add one: put its photos in public/repairs/<slug>/,
// add an entry here, then add the URL to public/sitemap.xml and public/llms.txt.
// Facts only: never publish serial numbers, names or street addresses.

export interface CasePhoto { file: string; width: number; height: number; alt: string; caption: string; }

export interface RepairCase {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string; // YYYY-MM-DD, the day the article went live
  facts: { label: string; value: string }[];
  cover: CasePhoto;
  sections: { heading: string; paragraphs?: string[]; list?: string[]; photos?: CasePhoto[] }[];
}

export const CASES: RepairCase[] = [
  {
    slug: "sub-zero-freezer-fan-noise-houston-77041",
    title: "Loud Noise from a Sub-Zero Freezer: Iced Evaporator and a Main Control Board Replacement",
    metaTitle: "Loud Sub-Zero Freezer Noise Repair | Houston 77041",
    description:
      "Repair case from Houston 77041: a Sub-Zero CL4250UFDID/S/P with a loud freezer noise. Ice around the evaporator, fan blades hitting it, main control board replaced.",
    published: "2026-11-28",
    facts: [
      { label: "Model", value: "Sub-Zero CL4250UFDID/S/P" },
      { label: "Area", value: "Houston, TX 77041" },
      { label: "Complaint", value: "Loud noise from the freezer compartment" },
      { label: "Found", value: "Freezer evaporator iced over; fan blades hitting the ice" },
      { label: "Fix", value: "Main control board replaced" },
      { label: "Result", value: "Unit working again" },
    ],
    cover: {
      file: "sub-zero-cl4250ufdid.jpg", width: 840, height: 1700,
      alt: "Stainless steel Sub-Zero built-in French door refrigerator with a bottom freezer drawer",
      caption: "The unit: a built-in Sub-Zero with French doors and a bottom freezer drawer.",
    },
    sections: [
      {
        heading: "The complaint",
        paragraphs: ["The customer reported a loud noise coming from the freezer compartment."],
        photos: [{
          file: "model-label.jpg", width: 1200, height: 378,
          alt: "Sub-Zero rating label showing model CL4250UFDID/S/P, serial number covered",
          caption: "Rating label: model CL4250UFDID/S/P (serial number covered).",
        }],
      },
      {
        heading: "What we found",
        paragraphs: [
          "The freezer evaporator was packed with ice, and the fan blades were hitting it. That contact was the source of the noise.",
          "The temperature in the upper part of the freezer had risen to 20°F. Together with the ice, this showed that air was no longer moving through the compartment normally.",
        ],
        photos: [{
          file: "freezer-frost.jpg", width: 1200, height: 900,
          alt: "Open Sub-Zero freezer compartment with heavy frost across the rear panel",
          caption: "Frost buildup across the rear panel of the freezer.",
        }],
      },
      {
        heading: "Diagnosis",
        paragraphs: ["Ice on an evaporator points to a defrost problem, so we tested the defrost components before replacing anything:"],
        list: ["Defrost heating element: tested good", "Defrost thermostat: tested good"],
      },
      {
        heading: "The repair",
        paragraphs: [
          "With the heater and thermostat working, the diagnosis led to the main control board. We replaced it, and the unit was working again.",
        ],
        photos: [{
          file: "top-compartment.jpg", width: 1200, height: 750,
          alt: "Top compartment of the Sub-Zero with the grille removed and R600a warning labels visible",
          caption: "Top compartment with the grille removed. The labels show this model uses R600a, a flammable refrigerant.",
        }],
      },
      {
        heading: "If your Sub-Zero freezer is making noise",
        paragraphs: [
          "A fan that suddenly gets loud, together with frost and a warmer freezer, can mean ice has built up around the evaporator. Clearing the ice alone does not tell you why it formed: the defrost parts and controls need to be tested.",
        ],
      },
    ],
  },
];

export const casePath = (slug: string) => `/repairs/${slug}/`;
export const casePhoto = (slug: string, file: string) => `/repairs/${slug}/${file}`;
