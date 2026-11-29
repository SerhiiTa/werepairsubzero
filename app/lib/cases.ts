// Real repair cases. To add one: put its photos in public/repairs/<slug>/,
// add an entry here, then add the URL to public/sitemap.xml and public/llms.txt.
// Job facts come only from the technician: never publish serial numbers, names
// or street addresses. Every article should be a full guide, not a short note:
// the real case, how the system works, what the owner can check, warranty,
// FAQ and links to related pages. Check manufacturer facts against its pages.
// Inline links in text use the form [label](/path/) or [label](https://...).

export interface CasePhoto { file: string; width: number; height: number; alt: string; caption: string; }

export type CaseBlock =
  | { p: string }
  | { h3: string }
  | { list: string[] }
  | { steps: string[] }
  | { table: { head: string[]; rows: string[][] } }
  | { photo: CasePhoto };

export interface CaseSection { id: string; heading: string; blocks: CaseBlock[]; }

export interface RepairCase {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string; // YYYY-MM-DD, the day the article went live
  updated?: string;
  facts: { label: string; value: string }[];
  intro: string[];
  cover: CasePhoto;
  sections: CaseSection[];
}

const SZ_FROST = "https://www.subzero-wolf.com/assistance/answers/sub-zero/common/ice-or-frost-buildup-in-freezer";
const SZ_GUIDE = "https://www.subzero-wolf.com/-/media/files/united-states/product-downloads/sub-zero-wolf/use-and-care/sub-zero/classic_ucg.pdf";
const SZ_WARRANTY = "https://www.subzero-wolf.com/warranty";
const FOOD = "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage";

export const CASES: RepairCase[] = [
  {
    slug: "sub-zero-freezer-fan-noise-houston-77041",
    title: "Loud Sub-Zero Freezer Noise: An Iced Evaporator Repair Case from Houston 77041",
    metaTitle: "Sub-Zero Freezer Loud Noise and Ice Buildup: Repair Guide",
    description:
      "Why a Sub-Zero freezer gets loud and ices up: a real Houston 77041 repair, safe checks to try first, food safety and the warranty facts to verify.",
    published: "2026-11-28",
    updated: "2026-11-28",
    facts: [
      { label: "Model", value: "Sub-Zero CL4250UFDID/S/P" },
      { label: "Area", value: "Houston, TX 77041" },
      { label: "Complaint", value: "Loud noise from the freezer compartment" },
      { label: "Found", value: "Freezer evaporator iced over; fan blades hitting the ice; 20°F in the upper freezer" },
      { label: "Tested good", value: "Defrost heating element and defrost thermostat" },
      { label: "Fix", value: "Main control board replaced" },
      { label: "Result", value: "Unit working again" },
    ],
    intro: [
      "A freezer that suddenly turns loud is easy to blame on a bad fan. In this Houston repair the fan was only the messenger: ice had packed the evaporator, and the fan blades were hitting it.",
      "Below is what we found on this Sub-Zero, how we narrowed it down, what you can safely check yourself, and what to verify about your warranty before you call any independent repair company, including us.",
    ],
    cover: {
      file: "sub-zero-cl4250ufdid.jpg", width: 840, height: 1700,
      alt: "Stainless steel Sub-Zero built-in French door refrigerator with a bottom freezer drawer in a Houston home",
      caption: "The unit: a built-in Sub-Zero with French doors and a bottom freezer drawer.",
    },
    sections: [
      {
        id: "complaint",
        heading: "The complaint: a loud noise from the freezer",
        blocks: [
          { p: "The customer called because of a loud noise coming from the freezer compartment. The appliance was a Sub-Zero Classic model, CL4250UFDID/S/P, a 42-inch built-in French door unit with the freezer at the bottom." },
          { p: "Any diagnosis starts with the exact model from the rating label. Sub-Zero has several product lines that look similar from the outside but differ inside, so the model number decides which parts and service information apply." },
          { photo: {
            file: "model-label.jpg", width: 1200, height: 378,
            alt: "Sub-Zero rating label showing model CL4250UFDID/S/P and R600a refrigerant, serial number and date covered",
            caption: "Rating label: model CL4250UFDID/S/P, refrigerant R-600a. Serial number and date are covered for privacy.",
          } },
          { h3: "Which sounds are worth a closer look" },
          { p: "Every refrigerator makes some noise: compressors start and stop, refrigerant gurgles, ice drops into the bin. What deserves attention is a change. A new rattling, ticking or grinding sound from inside the freezer, especially together with frost or soft food, is a different thing from the normal hum you are used to." },
        ],
      },
      {
        id: "findings",
        heading: "What we found: ice on the evaporator and 20°F upstairs",
        blocks: [
          { p: "The freezer evaporator was packed with ice, and the fan blades were hitting it. That contact produced the noise the customer heard." },
          { photo: {
            file: "freezer-frost.jpg", width: 1200, height: 900,
            alt: "Open Sub-Zero freezer drawer compartment with heavy frost across the rear panel",
            caption: "Frost across the rear panel of the freezer during the visit.",
          } },
          { p: "The temperature in the upper part of the freezer had also risen to 20°F. For comparison, Sub-Zero's [Classic series use and care guide](" + SZ_GUIDE + ") lists 0°F as the default freezer setting. A gap that large, combined with the ice, showed that air was no longer moving through the compartment the way it should." },
          { p: "Noise and temperature belonged to the same problem. Treating only the noise, for example by replacing the fan, would have left the ice in place." },
        ],
      },
      {
        id: "how-it-works",
        heading: "How a Sub-Zero freezer moves cold air and why ice stops it",
        blocks: [
          { p: "Inside the freezer, behind an interior panel, sits a cold coil called the evaporator. A fan pulls compartment air across that coil and pushes the chilled air back out. The refrigerant takes heat from the air, and the sealed refrigeration system carries it out of the cabinet." },
          { p: "Moisture is always getting in. Each time the door opens, warm and humid air enters, and in the Houston area that air carries plenty of water. The moisture freezes onto the coldest surface, which is the evaporator." },
          { p: "A thin layer of frost is expected, because the appliance removes it on its own. Trouble starts when it stays and keeps growing:" },
          { list: [
            "Ice fills the gaps between the coil fins, so less air can pass through.",
            "Less airflow means the compartment warms up, even though the compressor may keep running.",
            "The growing ice can reach the fan, and the blades start striking it.",
            "A fan working against ice can be damaged if the condition is left for long.",
          ] },
        ],
      },
      {
        id: "defrost",
        heading: "How automatic defrost works",
        blocks: [
          { p: "To keep the coil clear, the appliance periodically pauses cooling and warms the evaporator just long enough to melt the frost. Several parts have to cooperate:" },
          { table: {
            head: ["Part", "What it does", "What a failure can look like"],
            rows: [
              ["Defrost heating element", "Warms the coil so frost melts", "Ice keeps building on the evaporator"],
              ["Defrost thermostat", "Limits temperature during defrost", "Defrost does not run fully, or ends too early"],
              ["Main control board", "Decides when cooling and defrost run and switches power to components", "Good parts are never operated correctly"],
              ["Drain path", "Carries melt water away", "Water refreezes inside the freezer"],
            ],
          } },
          { p: "This is why a frosted evaporator is a symptom and not a diagnosis. Several different faults end in the same block of ice. Melting it makes the freezer look repaired, but if the cause is still there, the frost returns." },
        ],
      },
      {
        id: "diagnosis",
        heading: "Diagnosis: ruling out parts before replacing any",
        blocks: [
          { p: "Replacing parts one after another is the expensive way to find a fault. We checked the defrost components first:" },
          { table: {
            head: ["Checked", "Result"],
            rows: [
              ["Defrost heating element", "Tested good"],
              ["Defrost thermostat", "Tested good"],
              ["Main control board", "Needed replacement"],
            ],
          } },
          { p: "With the heater and the thermostat working, the further diagnosis led to the main control board. A heater can only melt ice when the control actually runs it, so a healthy heater does not by itself mean that defrost is working." },
          { p: "This result applies to this unit. The same noise and frost on another freezer can have a different cause, which is why we would not recommend ordering a control board from symptoms alone." },
          { h3: "Other causes of frost in a Sub-Zero freezer" },
          { p: "Sub-Zero's own [frost buildup troubleshooting page](" + SZ_FROST + ") lists causes that have nothing to do with electronics:" },
          { list: [
            "The freezer door or drawer was left open.",
            "A torn gasket lets humid air in.",
            "The freezer drain tube is frozen.",
            "A defrost element has failed.",
            "The ice maker is not filling properly.",
          ] },
        ],
      },
      {
        id: "repair",
        heading: "The repair: a new main control board",
        blocks: [
          { p: "We replaced the main control board, and the unit was working again." },
          { photo: {
            file: "top-compartment.jpg", width: 1200, height: 750,
            alt: "Top compartment of the Sub-Zero with the grille removed and flammable refrigerant warning labels visible",
            caption: "Top compartment with the grille removed. Warning labels mark the flammable R600a refrigerant.",
          } },
          { h3: "A safety note about R600a" },
          { p: "The rating label shows that this model uses R-600a, which is a flammable refrigerant. The [use and care guide](" + SZ_GUIDE + ") warns that the appliance contains flammable refrigerant and has to be serviced by qualified people. Do not puncture, cut or pry at anything inside the machine compartment or behind interior panels." },
          { h3: "After a repair like this" },
          { list: [
            "Give the appliance time to pull back down to its set temperature before judging the result.",
            "Keep the door openings short during the first day.",
            "Keep an appliance thermometer in the freezer so you can see the real temperature.",
            "Call back if the rattling or the frost returns. Do not wait for the food to soften again.",
          ] },
        ],
      },
      {
        id: "checklist",
        heading: "What to check yourself before booking a visit",
        blocks: [
          { p: "Some frost problems are solved without any parts. These checks follow Sub-Zero's published advice and do not involve taking the freezer apart:" },
          { steps: [
            "Make sure the door or drawer closes completely and nothing inside is holding it open. If a drawer is catching, pull it fully out and close it again.",
            "Look over the gasket for tears, rips or dried and cracked spots.",
            "On Classic and 600 series units, confirm that the freezer basket retainers are in place.",
            "Check the freezer setting. On electronic controls use 0°F.",
            "Empty and dry the ice bin if it is clogged with frost and ice particles.",
            "If the condenser has not been cleaned recently, clean it as described in the manual for your model.",
            "After a correction, close the door and wait 24 hours for temperature and frost to settle.",
          ] },
          { p: "If the frost or noise is still there after that, the appliance needs diagnosis. The full list is on [Sub-Zero's troubleshooting page](" + SZ_FROST + ")." },
          { h3: "What not to do" },
          { list: [
            "Do not chip or scrape ice with a knife, screwdriver or any other tool. One slip can pierce the coil, turning a defrost problem into a sealed system repair.",
            "Do not use a heat gun, torch or open flame, especially on a unit with flammable refrigerant.",
            "Do not remove interior panels to reach the coil.",
            "Do not keep resetting the power and hoping. The ice returns if the cause remains.",
          ] },
          { p: "For heavy icing, the Classic guide allows turning the unit off and using a hair dryer on low, kept moving, then wiping up the water. Follow the manual for your exact model, and protect the floor. Treat this as a temporary measure, not as the repair." },
        ],
      },
      {
        id: "food",
        heading: "Is the food still safe?",
        blocks: [
          { p: "A warm freezer raises a more urgent question than the noise. According to [FoodSafety.gov](" + FOOD + "), food may be safely refrozen if it still contains ice crystals or is at 40°F or below, although quality may suffer. The same source says a full freezer with the door closed holds a safe temperature for about 48 hours without power, and a half-full one about 24 hours." },
          { list: [
            "Measure the temperature with a thermometer instead of guessing by touch.",
            "Move food to another freezer or a cooler with ice if the repair has to wait.",
            "Open the warm freezer as little as possible.",
            "Discard meat, poultry, seafood and milk that have been at 40°F or warmer for more than 2 hours. Never taste food to test it.",
          ] },
        ],
      },
      {
        id: "warranty",
        heading: "Check your warranty before you call us",
        blocks: [
          { p: "We would rather you did not pay for a repair that the manufacturer covers. WeRepairSubZero is an independent company that works on out-of-warranty Sub-Zero appliances, so please check your coverage first." },
          { p: "Sub-Zero's residential warranty, as written in the [Classic series use and care guide](" + SZ_GUIDE + "), runs from the date of original installation:" },
          { table: {
            head: ["Coverage", "Period", "What it applies to"],
            rows: [
              ["Full warranty", "2 years", "Parts and labor for defects in materials or workmanship"],
              ["Full sealed system warranty", "5 years", "Compressor, condenser, evaporator, drier and connecting tubing"],
              ["Limited sealed system warranty", "12 years", "The same sealed system parts; labor and other costs are not included"],
            ],
          } },
          { p: "Three details matter. First, the two-year and five-year coverage require service by Sub-Zero Factory Certified Service. Second, a main control board is not on the sealed system list, so look to the two-year full warranty for it. Third, terms depend on the model and where it is installed, so read the warranty that belongs to your appliance." },
          { steps: [
            "Find the model and serial number on the rating label or the registration card.",
            "Find your installation date and the name of the dealer. Your closing papers, invoice or installer receipt usually help.",
            "Call Sub-Zero Customer Care at 800-222-7820, or start from the [Sub-Zero warranty page](" + SZ_WARRANTY + ").",
            "If the appliance is covered, schedule Factory Certified Service. If it is out of warranty, we can help.",
          ] },
        ],
      },
      {
        id: "booking",
        heading: "If your appliance is out of warranty",
        blocks: [
          { p: "Our diagnostic visit is $120, and the fee is waived if you proceed with the repair. Repairs carry a 90-day labor warranty and a 1-year parts warranty. You can read [who we are and how we work](/about/) before booking." },
          { p: "These details make the first visit faster:" },
          { list: [
            "The model number from the rating label.",
            "When the noise started and whether it is constant or comes and goes.",
            "The freezer temperature you measured and the setting on the control panel.",
            "Any message or code on the display.",
            "A photo of the frost and a short video with the sound.",
          ] },
          { p: "We serve [Houston](/houston/), [Memorial](/memorial/), [Katy](/katy/), [Bellaire](/bellaire/), [Sugar Land](/sugar-land/) and [The Woodlands](/the-woodlands/). To set up a visit, [book online](/book/) or call (346) 413-8813." },
        ],
      },
      {
        id: "prevention",
        heading: "Habits that lower the risk of ice buildup",
        blocks: [
          { p: "No routine prevents an electronic part from failing, but good habits reduce moisture and strain, and help you notice trouble early." },
          { list: [
            "Clean the condenser every 6 to 12 months, which is the interval in the Classic guide. Vacuum gently in the direction of the fins.",
            "Take door alarms seriously and check that drawers are fully closed.",
            "Wipe the gaskets and inspect them a few times a year.",
            "Let hot food cool briefly and cover it before storing, so less moisture goes inside.",
            "Leave room around the air openings inside the compartment.",
            "Keep a thermometer in the freezer and glance at it from time to time.",
          ] },
          { p: "See our [Sub-Zero repair and maintenance services](/#services) if you would like a technician to look after the appliance." },
        ],
      },
      {
        id: "faq",
        heading: "Frequently asked questions",
        blocks: [
          { h3: "Why is my Sub-Zero freezer suddenly loud?" },
          { p: "One common reason is a fan blade touching ice, especially when you also see frost or a warmer compartment. Loose items, a worn fan motor and other faults can sound similar, so the cause has to be confirmed." },
          { h3: "Will defrosting the freezer fix it?" },
          { p: "It may stop the noise for a while. If the ice came from a one-time event such as a door left open, that can be enough. If a defrost part or the control is at fault, the ice comes back." },
          { h3: "How cold should the freezer be?" },
          { p: "The default setting in Sub-Zero's Classic guide is 0°F. After a correction or a repair, allow time for the compartment to recover." },
          { h3: "Does frost always mean a bad control board?" },
          { p: "No. In this case the heater and thermostat tested good and the board needed replacement. Gaskets, doors, drain tubes, the ice maker and defrost parts can all cause frost." },
          { h3: "Do you repair appliances that are still under warranty?" },
          { p: "Our work is on out-of-warranty Sub-Zero appliances. If yours is still covered, contact Sub-Zero first." },
        ],
      },
    ],
  },
];

export const casePath = (slug: string) => `/repairs/${slug}/`;
export const casePhoto = (slug: string, file: string) => `/repairs/${slug}/${file}`;
export const casePhotos = (c: RepairCase) => [
  c.cover,
  ...c.sections.flatMap((s) => s.blocks.flatMap((b) => ("photo" in b ? [b.photo] : []))),
];
