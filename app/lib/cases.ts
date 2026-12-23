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
const SZ_736 = "https://assets.ajmadison.com/ajmadison/itemdocs/QR736TC.pdf";
const OLD_CASE = "/repairs/sub-zero-freezer-fan-noise-houston-77041/";
const CYPRESS = "sub-zero-sealed-systems-cross-connected-cypress-77429";
const ICEMAKER = "sub-zero-695-ice-maker-overfill-water-valve-houston-77024";
const SUGARLAND632 = "sub-zero-632-refrigerator-overcooling-control-board-sugar-land-77498";
const SZ_TEMP = "https://www.subzero-wolf.com/assistance/answers/sub-zero/common/refrigerator-and-freezer-temperature-settings";
const SZ_ICEBLOCK = "https://www.subzero-wolf.com/assistance/answers/sub-zero/common/ice-block-or-water-leaking-in-ice-maker-area";
const SZ_PSI = "https://www.subzero-wolf.com/assistance/answers/sub-zero/common/500-and-600-series-water-pressure-requirements";

export const CASES: RepairCase[] = [
  {
    slug: SUGARLAND632,
    title: "Sub-Zero Refrigerator Too Cold and Freezing Food: A Control Board Repair in Sugar Land 77498 (Model 632/S)",
    metaTitle: "Sub-Zero Refrigerator Too Cold: Control Board Repair",
    description:
      "A Sub-Zero 632/S in Sugar Land 77498 showed 15°F in the refrigerator instead of 37°F. A failed relay on the control board kept the compressor running. What we found and how it was fixed.",
    published: "2026-12-23",
    updated: "2026-12-23",
    facts: [
      { label: "Model", value: "Sub-Zero 632/S, built-in side-by-side" },
      { label: "Area", value: "Sugar Land, TX 77498" },
      { label: "Complaint", value: "Refrigerator section far too cold; the display showed 15°F instead of about 37°F" },
      { label: "Found", value: "A power relay on the main control board had failed and did not switch the compressor off when it should" },
      { label: "Fix", value: "Main control board replaced" },
      { label: "Result", value: "Refrigerator section controlled by the board again" },
    ],
    intro: [
      "Most people call a repair company when a refrigerator is too warm. This Sugar Land owner called because it was far too cold: the display showed 15°F in the refrigerator section.",
      "Too cold is a real fault, not a lucky break. Below is what the owner saw, what caused it, how the repair went, and what to do if your own Sub-Zero starts freezing the fresh food.",
    ],
    cover: {
      file: "unit-front.jpg", width: 900, height: 1200,
      alt: "Stainless steel built-in Sub-Zero side-by-side refrigerator and freezer with tall tubular handles in a Sugar Land home",
      caption: "The unit: a built-in Sub-Zero 632/S side-by-side in a Sugar Land home.",
    },
    sections: [
      {
        id: "complaint",
        heading: "The complaint: the refrigerator section was at 15°F",
        blocks: [
          { p: "The owner lives in Sugar Land, ZIP 77498. The refrigerator section of the unit was running much too cold, and the control panel showed it: 15°F instead of about 37°F." },
          { photo: {
            file: "display.jpg", width: 1200, height: 579,
            alt: "Blue lit control panel display of a Sub-Zero showing two temperature readings and the word ICE",
            caption: "The control panel display during the visit. The owner reported 15°F in the refrigerator section where about 37°F was expected.",
          } },
          { p: "For comparison, Sub-Zero says that on products with an electronic control panel, a [refrigerator set to 38°F and a freezer set to 0°F](" + SZ_TEMP + ") are the ideal food storage temperatures. A fresh-food section at 15°F is 17 degrees below freezing." },
          { photo: {
            file: "fresh-food-section.jpg", width: 900, height: 1200,
            alt: "Emptied fresh-food section of a Sub-Zero 632 with glass shelves, crisper drawers and the control panel at the top",
            caption: "The fresh-food section, emptied for the repair.",
          } },
        ],
      },
      {
        id: "model",
        heading: "The unit: a Sub-Zero 632/S from 2002",
        blocks: [
          { p: "The rating label gives the model as 632/S, refrigerant R-134a, and a date of December 2002. It is an out-of-warranty unit that is more than twenty years old and still worth repairing, as this case shows." },
          { photo: {
            file: "model-label.jpg", width: 1200, height: 383,
            alt: "Sub-Zero rating label showing model 632/S, R134a refrigerant and the date December 2002, with the serial number covered",
            caption: "Rating label: model 632/S, R-134a, dated December 2002. Serial number covered for privacy.",
          } },
        ],
      },
      {
        id: "cause",
        heading: "What went wrong: the board could not switch the compressor off",
        blocks: [
          { p: "A Sub-Zero keeps its temperature with a simple loop. Sensors report the temperature in each section to the main control board. When a section is warmer than its setting, the board powers the cooling parts, including the compressor. When it is cold enough, the board is supposed to stop them." },
          { p: "The board does the switching with relays, small electrically operated switches. In this unit, a power relay on the main control board had failed. It no longer switched the compressor off when it should have. The compressor kept running, and the refrigerator section kept getting colder than its setting, down to 15°F." },
          { p: "That explains the symptom. The setting was not the issue, and the compressor itself did not need replacing. The part that failed was the switch that is supposed to turn it off." },
          { h3: "Why a unit like this is a small problem that gets expensive" },
          { list: [
            "Food in the fresh-food section freezes: lettuce, milk, eggs, produce and drinks.",
            "Glass bottles and cans can crack when the liquid in them freezes.",
            "A compressor that never rests wears faster and uses far more electricity.",
          ] },
        ],
      },
      {
        id: "repair",
        heading: "The repair: a new main control board",
        blocks: [
          { p: "The fix was to replace the main control board. We used a Sub-Zero Factory Authorized Parts control board, part 4204380, listed on its box as a service control board for 600 and 700 Series units." },
          { photo: {
            file: "new-board-box.jpg", width: 1000, height: 581,
            alt: "Box label of a Sub-Zero Factory Authorized Parts control board, part number 4204380",
            caption: "The new part: Sub-Zero Factory Authorized Parts, control board 4204380 for 600 and 700 Series service.",
          } },
          { p: "The box carries a warning to check the part against the model and serial number before installing it, because a service board is not returnable once opened. It is also a good reminder why the exact model matters on any Sub-Zero repair." },
          { photo: {
            file: "control-board.jpg", width: 900, height: 1200,
            alt: "Technician holding a Sub-Zero control board with relays, transformer and display connector inside the unit",
            caption: "The control board during the replacement.",
          } },
          { steps: [
            "Confirm the model and the symptom on the display, and check the unit's setting.",
            "Switch off the power and unplug the unit before any work on the board.",
            "Label and disconnect the connectors, then remove the old board.",
            "Install the new board and reconnect every connector in its original position.",
            "Restore power and set the temperatures.",
            "Watch the unit cycle, and confirm the compressor now stops when the section is cold enough.",
          ] },
        ],
      },
      {
        id: "if-yours",
        heading: "If your Sub-Zero is freezing the food",
        blocks: [
          { p: "Check these first, and keep food safe:" },
          { list: [
            "Read the setting and the actual temperature on the control panel. A setting near 38°F with a reading far below it is a fault.",
            "Put a thermometer in the refrigerator section to confirm what the display says.",
            "Make sure the display is in the units you expect, Fahrenheit or Celsius.",
            "Move glass bottles and delicate food to another refrigerator.",
          ] },
          { p: "Do not count on the control panel to stop it. If the fault is in the board's switching, the board cannot cut power to the compressor, and turning the section off on the panel may not stop the cooling. In that situation the unit may need to be unplugged, or the breaker switched off, until it is serviced. Move the food first, because the freezer section stops too." },
          { p: "Allow 24 hours after any change to a setting before judging the result, as Sub-Zero advises on its [temperature settings page](" + SZ_TEMP + ")." },
        ],
      },
      {
        id: "warranty",
        heading: "Warranty and booking in Sugar Land",
        blocks: [
          { p: "If your appliance is still under warranty, contact Sub-Zero first: see Sub-Zero's [warranty page](" + SZ_WARRANTY + "). If it is out of warranty, we can help. The diagnostic visit is $120 and is applied toward the work if you proceed. Repairs carry a 90-day labor warranty and a 1-year parts warranty." },
          { p: "These details make the first visit faster:" },
          { list: [
            "The model number from the rating label.",
            "The setting and the reading on the display, or a photo of it.",
            "When the problem started, and whether the compressor ever stops.",
            "Whether food or bottles have already frozen.",
          ] },
          { p: "Our specialist for the area serves [Sugar Land](/sugar-land/), Richmond, Fulshear and [Katy](/katy/). See [our team](/about/#team), then [book online](/book/) or call (346) 413-8813. More real cases: [a Memorial-area ice maker overflow](/repairs/" + ICEMAKER + "/) and [a loud Sub-Zero freezer caused by an iced evaporator](" + OLD_CASE + ")." },
        ],
      },
      {
        id: "faq",
        heading: "Frequently asked questions",
        blocks: [
          { h3: "Why is my Sub-Zero refrigerator freezing my food?" },
          { p: "The most common cause is a section that keeps cooling past its setting. That can come from a sensor problem, a control fault or a stuck relay that never shuts the compressor off. A diagnosis tells which. In this case it was a relay on the main control board." },
          { h3: "Is it safe to keep using it?" },
          { p: "Not for long. Food is freezing, bottles can break, and the compressor never rests. Move what you can to another refrigerator and have it checked." },
          { h3: "Is a Sub-Zero from 2002 worth repairing?" },
          { p: "Often yes. In this case a new board restored normal control of the refrigerator section. A diagnosis shows whether your unit is in the same condition." },
          { h3: "Will a new board fix every temperature problem?" },
          { p: "No. Boards are one of many possible causes. Sensors, fans, defrost parts and the sealed system can all cause temperature problems, so the board is replaced only after testing points to it." },
          { h3: "Do you serve Sugar Land and Fulshear?" },
          { p: "Yes. A specialist who works in Sugar Land, Richmond, Fulshear and Katy covers those areas." },
          { h3: "Do you repair appliances that are still under warranty?" },
          { p: "Our work is on out-of-warranty Sub-Zero appliances. If yours is still covered, contact Sub-Zero first." },
        ],
      },
    ],
  },
  {
    slug: ICEMAKER,
    title: "Sub-Zero Ice Maker Overfilling and Flooding the Freezer: A Water Valve Repair in Houston 77024 (Model 695)",
    metaTitle: "Sub-Zero Ice Maker Overflow: Water Valve Repair Guide",
    description:
      "A Sub-Zero 695 in Houston 77024 overfilled its ice maker and flooded the freezer. The cause, the water valve repair, what to check first, and why the price varies.",
    published: "2026-12-13",
    updated: "2026-12-13",
    facts: [
      { label: "Model", value: "Sub-Zero 695/F, built-in side-by-side with water and ice dispenser" },
      { label: "Area", value: "Houston, TX 77024 (Memorial Drive and North Post Oak Lane area)" },
      { label: "Complaint", value: "Ice maker overfilled; water ran from the ice maker into the freezer compartment" },
      { label: "Cause", value: "The water valve was no longer controlling the water supply correctly" },
      { label: "Fix", value: "Water valve replaced" },
      { label: "Result", value: "Water supply under control again" },
    ],
    intro: [
      "Water and a freezer do not mix. When an ice maker keeps filling after the ice mold is already full, the extra water has only one place to go: down into the freezer, where it freezes into a sheet or a solid block of ice.",
      "That is what happened in this Memorial-area kitchen. Below is what the owner saw, what caused it, how the repair went, what you can safely check yourself, and why we do not quote a price for this kind of job before we see the kitchen.",
    ],
    cover: {
      file: "unit-front.jpg", width: 900, height: 1200,
      alt: "Stainless steel built-in Sub-Zero side-by-side refrigerator and freezer with a water and ice dispenser in a Houston kitchen",
      caption: "The unit: a built-in Sub-Zero side-by-side with a water and ice dispenser.",
    },
    sections: [
      {
        id: "complaint",
        heading: "The complaint: the ice maker kept filling and water reached the freezer",
        blocks: [
          { p: "The owner called from the Memorial area of Houston, ZIP 77024, near Memorial Drive and North Post Oak Lane. The ice maker in the freezer was overfilling. Water was not staying in the ice mold: it ran out of the ice maker area and into the freezer compartment." },
          { p: "The appliance is a Sub-Zero built-in side-by-side with a water and ice dispenser in the refrigerator door. The rating label gives the model as 695/F. Knowing the exact model comes first on any job, because it decides which parts and service information apply." },
          { photo: {
            file: "model-label.jpg", width: 1200, height: 432,
            alt: "Sub-Zero rating label showing model 695/F, 4.5 oz refrigerant for the refrigerator, 7.0 oz for the freezer, R134a and the date February 2007, with the serial number covered",
            caption: "Rating label: model 695/F, R-134a, a separate refrigerant amount for the refrigerator (4.5 oz) and the freezer (7.0 oz). Dated February 2007. Serial number covered for privacy.",
          } },
          { p: "An overfilling ice maker is more than an annoyance. Water that reaches the freezer can freeze around the ice maker and the bin, jam the ice maker, and in some cases find its way out of the freezer onto the floor." },
        ],
      },
      {
        id: "how-it-works",
        heading: "How the ice maker gets its water",
        blocks: [
          { p: "The ice maker does not control the water by itself. A water line from the house comes to the appliance and ends at a water valve, a small electrically operated valve near the floor. When the ice maker asks for water, the control opens the valve for a short time. The water goes through a tube to the ice mold and freezes into cubes. The same valve assembly also supplies the water dispenser in the door." },
          { p: "Everything depends on the valve closing completely when the signal stops. If it does not, water keeps trickling or flowing toward the ice maker and the mold overfills." },
          { photo: {
            file: "water-valves.jpg", width: 1200, height: 900,
            alt: "Water valve assembly with blue plastic bodies and metal mounting brackets at the base of a Sub-Zero unit, one section pulled out onto the tile floor",
            caption: "The water valve assembly at the base of the unit, pulled out so the valve could be replaced.",
          } },
        ],
      },
      {
        id: "causes",
        heading: "Why an ice maker overfills: the causes in the order we check them",
        blocks: [
          { p: "Sub-Zero's own page on [ice blocks and water leaking in the ice maker area](" + SZ_ICEBLOCK + ") names three causes: a jammed ice cube, a water valve that is not operating properly, and an incorrect water fill setting. It also lists low water pressure to the unit as a cause. In practice we look at them like this:" },
          { table: {
            head: ["Possible cause", "What it looks like", "How it is checked"],
            rows: [
              ["Jammed ice cube or obstruction", "Ice maker stops mid-cycle, water spills near the mold", "Look in the ice maker and bin; clear the jam"],
              ["Ice bin not seated or not level", "Water or ice builds up around the bin", "Reseat the bin; see whether the water stops when it is removed"],
              ["Frozen fill tube or ice in the fill cup", "Water is diverted and spills over", "Look for ice around the tube and the ice maker"],
              ["Water pressure outside the range", "Valve does not work or close properly", "Pressure check by a plumber; Sub-Zero gives the range for your series"],
              ["Water valve not shutting off", "Water keeps coming after the cycle should end", "Watch the fill cycle; replace the valve if water does not stop"],
            ],
          } },
          { p: "In this kitchen the water valve was the part that had to be replaced." },
        ],
      },
      {
        id: "repair",
        heading: "The repair: replacing the water valve",
        blocks: [
          { p: "The valve sits low in the machine area at the base of the unit. To reach it, the appliance has to come forward out of its opening, the water line is shut off and disconnected, and the valve is replaced together with its connections." },
          { photo: {
            file: "wiring-lint.jpg", width: 1200, height: 900,
            alt: "Close-up of a wiring connector and metal bracket at the water valve covered with a thick layer of dust and lint",
            caption: "The area around the valve wiring before cleaning: a thick layer of dust and lint.",
          } },
          { p: "While the valve area is open, it is also the right moment to clean it. Dust and lint settle on wiring and brackets low in the cabinet, and they are easy to remove with the unit pulled out. The usual steps for a job like this:" },
          { steps: [
            "Protect the floor and the front of the appliance.",
            "Shut off the water supply and the ice maker, then disconnect power.",
            "Pull the appliance forward from its opening to reach the base.",
            "Disconnect the water lines and the valve wiring; note where each one goes.",
            "Install the new water valve and reconnect lines and wiring.",
            "Restore water and power, and check every connection for leaks.",
            "Run the ice maker through a fill cycle and confirm that the water stops when it should.",
            "Clean the area, push the appliance back, and leave the floor clean and dry.",
          ] },
        ],
      },
      {
        id: "price",
        heading: "Why we do not post a price for this repair",
        blocks: [
          { p: "The part is only one piece of this job. What changes the price a great deal is the house around the appliance, and we only know that once we see it." },
          { list: [
            "Wood floors. A heavy built-in appliance cannot simply be slid across wood. The floor has to be protected, and that takes time and materials.",
            "Wood panels or overlays on the doors. Custom wood fronts add weight and are easy to scratch or knock, so the unit must be handled more carefully.",
            "Appliances set into a niche. Taking a built-in out of its opening often needs a second technician, and sometimes more than one trip to the vehicle for equipment.",
            "Water damage that is already there. If water reached the floor or the cabinet, that has to be looked at before the unit goes back.",
            "The condition of the appliance. Lint, corrosion or old connections change how long the work takes.",
          ] },
          { p: "A flat number published online would be wrong for most kitchens: too high for an easy one, too low for a hard one. So we give the price after we know the conditions, and we explain it before any work begins." },
        ],
      },
      {
        id: "first-steps",
        heading: "What you can do first if your ice maker overfills",
        blocks: [
          { p: "Stopping the water quickly matters more than finding the cause. These steps are safe for most owners:" },
          { steps: [
            "Turn off the ice maker (the control arm or the switch for your model).",
            "Take out the ice bin and see whether the water keeps flowing. Sub-Zero suggests this check on its [ice leak page](" + SZ_ICEBLOCK + ").",
            "If water keeps coming, close the water supply valve to the appliance.",
            "Soak up standing water and look at the floor and cabinet bottom for moisture.",
            "Do not chip ice with a knife or screwdriver. You can puncture the liner or damage the ice maker.",
            "Keep the freezer door closed when you can, and move items from affected shelves.",
            "Call for service. A valve that does not shut off will not fix itself.",
          ] },
          { p: "Water pressure matters too. Sub-Zero states that all [500 and 600 Series models need 20 to 100 psi of steady water pressure](" + SZ_PSI + ") for the ice maker and water dispenser to work properly. Sub-Zero does not provide a tool to check it, so a plumber is the right person to measure it if you suspect a problem." },
        ],
      },
      {
        id: "warranty",
        heading: "Warranty and who to call",
        blocks: [
          { p: "Check whether your appliance is still covered before calling an independent company. Sub-Zero's [warranty page](" + SZ_WARRANTY + ") explains the terms. If the unit is covered, contact Sub-Zero first." },
          { p: "If it is out of warranty, we can help. Our repairs carry a 90-day labor warranty and a 1-year parts warranty. You can read [who we are and how we work](/about/) before booking." },
        ],
      },
      {
        id: "booking",
        heading: "Booking a visit in Memorial and nearby",
        blocks: [
          { p: "These details make the first visit faster:" },
          { list: [
            "The model number from the rating label.",
            "When the overfilling started and whether it happens on every cycle.",
            "A photo of the ice maker and bin, and of any ice or water in the freezer.",
            "What the floor and the door fronts are made of, and whether the appliance sits in a niche.",
            "Whether the water supply to the appliance has been shut off.",
          ] },
          { p: "We serve [Memorial](/memorial/), [Houston](/houston/), [Katy](/katy/), [Bellaire](/bellaire/), [Sugar Land](/sugar-land/) and [The Woodlands](/the-woodlands/). To set up a visit, [book online](/book/) or call (346) 413-8813. See also our [Sub-Zero repair and maintenance services](/#services) and another real case: [a loud Sub-Zero freezer caused by an iced evaporator](" + OLD_CASE + ")." },
        ],
      },
      {
        id: "faq",
        heading: "Frequently asked questions",
        blocks: [
          { h3: "Why is water coming out of my Sub-Zero ice maker into the freezer?" },
          { p: "The most common reasons are a water valve that does not shut off, a jammed ice cube, an ice bin that is not seated, or water pressure outside the range. The valve was the cause in this case." },
          { h3: "Can I keep using the freezer while it overfills?" },
          { p: "Turn off the ice maker and close the water supply to the appliance first. Then the freezer can keep cooling while you wait for service, but water that has already frozen will need to be cleared." },
          { h3: "Is replacing a water valve a big repair?" },
          { p: "The part itself is not the hard part. Getting to it is: the appliance has to be moved out of its opening, and the floor and the finish have to be protected. That is why the price depends on the kitchen." },
          { h3: "Why will you not give me a price over the phone?" },
          { p: "Because floors, door panels, the way the unit is installed and the damage already present all change the work. We would rather tell you an accurate price after we see the conditions than a number that turns out to be wrong." },
          { h3: "Does my floor have to be protected?" },
          { p: "Yes, always. On wood floors, and with wood door panels, we take extra steps to protect them, and we allow the time that takes." },
          { h3: "Do you repair appliances that are still under warranty?" },
          { p: "Our work is on out-of-warranty Sub-Zero appliances. If yours is still covered, contact Sub-Zero first." },
        ],
      },
    ],
  },
  {
    slug: CYPRESS,
    title: "Sub-Zero Not Cooling in Cypress, TX: Two Sealed Systems Joined Into One (736TC Repair Case, 77429)",
    metaTitle: "Sub-Zero Not Cooling: Cross-Connected Sealed Systems",
    description:
      "A Cypress 77429 Sub-Zero 736TC cooled poorly because an earlier repair joined two sealed systems into one. What we found, the fix and what to check.",
    published: "2026-12-09",
    updated: "2026-12-09",
    facts: [
      { label: "Model", value: "Sub-Zero 736TC (a pair of integrated units installed side by side)" },
      { label: "Area", value: "Cypress, TX 77429" },
      { label: "Complaint", value: "One unit cooled poorly, in both its fresh-food and its freezer section" },
      { label: "Found", value: "Two sealed systems joined into one circuit with two different compressors, left by a repair about nine years earlier" },
      { label: "Fix", value: "New original Sub-Zero compressors; the sealed systems separated again" },
      { label: "Result", value: "Cooling restored in both sections" },
    ],
    intro: [
      "Picture a refrigerator that almost works. The food stays cold enough that nobody panics, the freezer is never quite hard, the fresh-food side never quite cold. In this Cypress kitchen, that went on for about nine years.",
      "The cause was not a worn-out part. An earlier repair had joined two sealed systems that are built to stay independent. Below is what we found, why it matters, how it was fixed, and what you can safely check if your own Sub-Zero is not cooling.",
    ],
    cover: {
      file: "front-panels.jpg", width: 900, height: 887,
      alt: "Two integrated Sub-Zero units installed side by side behind white beadboard custom cabinet panels in a Cypress, Texas kitchen",
      caption: "Two integrated Sub-Zero units behind matching custom panels. Nothing on the outside shows what is behind them.",
    },
    sections: [
      {
        id: "complaint",
        heading: "The complaint: one unit never cooled properly",
        blocks: [
          { p: "The owner has two integrated Sub-Zero units installed side by side in a kitchen in Cypress, ZIP 77429. The complaint was about one of them: neither its fresh-food section nor its freezer section was cooling the way it should." },
          { p: "The label on the unit reads model 736TC. Sub-Zero's [quick reference for the 736TC(I)](" + SZ_736 + ") describes it as an integrated combination unit with an upper refrigerator and freezer drawers, made to blend into custom cabinetry. The panels, handles and cabinet trim are the owner's; the cooling machinery behind them is Sub-Zero's." },
          { photo: {
            file: "fresh-food-section.jpg", width: 900, height: 1200,
            alt: "Empty fresh-food compartment of a Sub-Zero 736TC with the electronic control panel lit and two boxes of baking soda on the glass shelf",
            caption: "The fresh-food section, emptied before the repair. The owner reported that this unit was not cooling properly.",
          } },
          { p: "A problem like this rarely announces itself. The unit runs, the light comes on, the compressor hums, and some cooling happens. That is why a half-working sealed system can be lived with for a long time." },
        ],
      },
      {
        id: "four-systems",
        heading: "Two units, four sealed systems",
        blocks: [
          { p: "These units use a dual refrigeration system. In plain terms, the refrigerator and the freezer each have their own sealed system with their own compressor. Sub-Zero lists the dual system among the features of the 736TC(I) in the quick reference linked above. One unit therefore holds two compressors, and two units side by side hold four." },
          { p: "The rating label shows the same thing. It lists a separate refrigerant amount for each system, 4.5 oz for the refrigerator and 8.0 oz for the freezer, with R-134a as the refrigerant. The serial number is covered in the photo for the owner's privacy." },
          { photo: {
            file: "model-label.jpg", width: 1200, height: 571,
            alt: "Sub-Zero rating label showing model 736TC, separate refrigerant amounts for refrigerator and freezer, R134a refrigerant and the date August 2007, with the serial number covered",
            caption: "Rating label: model 736TC, R-134a, a separate amount for the refrigerator (4.5 oz) and for the freezer (8.0 oz). Dated August 2007. Serial number covered.",
          } },
          { p: "Every one of those systems is a closed loop with the same basic parts:" },
          { table: {
            head: ["Part", "What it does"],
            rows: [
              ["Compressor", "Pumps the refrigerant around the loop"],
              ["Condenser", "Gives the heat back to the room air, which is why the grille at the bottom of the unit must stay clear"],
              ["Evaporator", "The cold coil that takes the heat out of the compartment"],
              ["Metering device and drier", "Control how much refrigerant reaches the evaporator and keep moisture out of the loop"],
            ],
          } },
          { p: "Each system has its own refrigerant amount, its own operating pressures and its own controls. The freezer system has to run much colder than the refrigerator system, and its parts are sized for that job." },
        ],
      },
      {
        id: "found",
        heading: "What we found: the two systems had been tied together",
        blocks: [
          { p: "With the machine compartment open, the piping told the story. Instead of two independent loops, the refrigerator system and the freezer system of this unit had been joined into one circuit, with two different compressors working in it." },
          { p: "That is not how Sub-Zero builds these units, as the separate refrigerant amounts on the label show. The connection came from an earlier repair, about nine years ago, when the systems were put together incorrectly. The unit had been running in that condition ever since." },
          { photo: {
            file: "evaporator-frost.jpg", width: 900, height: 1200,
            alt: "Evaporator coil with thick frost on the upper part and a nearly clear lower part",
            caption: "Frost on an evaporator coil: thick on the upper part, almost none on the lower part.",
          } },
          { p: "Uneven frost like this shows that a coil is not being cooled evenly, but it does not prove why. Many different faults can leave frost behind. What settled this case was the plumbing in the machine compartment." },
          { photo: {
            file: "gauge.jpg", width: 800, height: 1067,
            alt: "Digital refrigerant pressure gauge set to R134a lying on a blue moving blanket",
            caption: "A digital pressure gauge in R-134a mode, one of the instruments used on this job.",
          } },
          { photo: {
            file: "work-area.jpg", width: 900, height: 1200,
            alt: "Open machine compartment of a built-in Sub-Zero unit with a compressor, evaporator tubing, gauges, a vacuum pump and tools laid out on a blanket",
            caption: "The machine compartment open, with a moving blanket protecting the owner's floor.",
          } },
        ],
      },
      {
        id: "why",
        heading: "Why two sealed systems must stay separate",
        blocks: [
          { p: "The refrigerator and the freezer ask for different things from their refrigerant. When the two systems are joined into one circuit, neither gets what it was designed for:" },
          { list: [
            "Different jobs. The freezer coil runs far colder than the fresh-food coil, so each system is built for its own pressures.",
            "Different compressors. Each compressor is matched to its own system and starts and stops with the needs of its own section. In one shared loop, one compressor can end up working against the other.",
            "A refrigerant amount that fits neither coil. The label gives one amount for the refrigerator and another for the freezer. A merged loop has a single shared charge that does not match what either section needs.",
            "More wear. Compressors that run long and work against each other age faster.",
          ] },
          { p: "The result is the one the owner lived with: weak cooling in both sections of the same unit, with the machine running and the cabinet never quite getting there. If you have had a sealed-system repair in the past and the unit has never been quite right since, tell your technician." },
        ],
      },
      {
        id: "repair",
        heading: "The repair: new original compressors, two separate systems again",
        blocks: [
          { p: "We installed new original Sub-Zero compressors and redirected the piping so that each section again has its own independent sealed system." },
          { photo: {
            file: "new-compressor.jpg", width: 1200, height: 900,
            alt: "New black compressor sitting on its Sub-Zero factory box next to brazing torches on a blue moving blanket",
            caption: "A new compressor in its Sub-Zero box, with the brazing torches ready. The shipping label on the box is blurred.",
          } },
          { p: "A repair that opens a sealed system follows a fixed order, and the tools in the photos belong to it: silver brazing alloy and torches to make the joints, nitrogen to keep the inside of the tubing clean while brazing, a vacuum pump to pull the air and moisture out of the loop, and gauges to watch the system. After that the system gets the refrigerant amount printed on the rating label. A sealed system is charged by weight, not by guessing, because the amounts are only a few ounces." },
          { p: "After the repair the unit started cooling normally in both sections, like a new one." },
          { h3: "Why original parts" },
          { p: "A compressor has to match the system it serves. We install original Sub-Zero compressors so that the replacement is the one the system was designed around." },
        ],
      },
      {
        id: "checks",
        heading: "What to check before you call",
        blocks: [
          { p: "A sealed-system fault is only one of several reasons a Sub-Zero stops cooling well. These checks are safe, take a few minutes and give a technician useful information:" },
          { steps: [
            "Look at the control panel. Make sure the unit is on and write down any message or code.",
            "Make sure every door and drawer closes fully and that the gaskets are clean and sealing.",
            "If you have two units side by side, compare them. Note which unit is affected and whether the problem is in the fresh-food section, the freezer section or both.",
            "Check the grille at the bottom of the unit. Dust, pet hair or stored items on it make the condenser work harder. Our [earlier case article](" + OLD_CASE + "#checklist) lists what to do about condenser cleaning.",
            "Put an appliance thermometer inside and read it after several hours. Photograph the display and the thermometer.",
            "Move food to another refrigerator or a cooler if the unit stays warm.",
          ] },
          { h3: "What not to do" },
          { list: [
            "Do not add refrigerant from a can or a kit. A sealed system does not use up refrigerant. A low amount means a leak or another fault, and the amount in these systems is only a few ounces.",
            "Do not remove panels or touch the tubing in the machine compartment.",
            "Do not keep resetting the power and hoping. A cooling problem that returns has a cause.",
          ] },
          { p: "If food has been warm, see the guidance on [FoodSafety.gov](" + FOOD + ") and use a thermometer instead of guessing." },
        ],
      },
      {
        id: "service-call",
        heading: "Why the $120 service call costs what it does",
        blocks: [
          { p: "Our service call is $120. If you go ahead with the repair, that amount is applied toward the work, so you do not pay for the visit twice." },
          { p: "It is a fair question why a visit that sometimes ends with a short answer costs that much. This case shows why:" },
          { list: [
            "Diagnosis is the work that prevents wrong repairs. With four sealed systems in one wall, a quick look could have blamed one compressor and replaced it, and the real problem would have stayed in the plumbing.",
            "A sealed-system fault cannot be seen from the front of the unit. Finding it takes gauges, temperature readings and following the circuit.",
            "The fee covers the technician's time and travel and the instruments brought to the job. We work on Sub-Zero only, so the person who diagnoses your unit knows how it should be built.",
            "A wrong repair costs far more than a correct diagnosis. Parts and a second visit are the expensive part, not the first visit.",
          ] },
          { p: "You can read [who we are and how we work](/about/) before booking." },
        ],
      },
      {
        id: "local",
        heading: "Sub-Zero service in Cypress and across Houston",
        blocks: [
          { p: "Cypress, ZIP codes 77429 through 77433, is part of our service area, together with [Houston](/houston/), [Memorial](/memorial/), [Katy](/katy/), [Bellaire](/bellaire/), [Sugar Land](/sugar-land/) and [The Woodlands](/the-woodlands/). We work Monday to Saturday, 8:00 AM to 6:00 PM." },
          { p: "Houston's long, humid cooling season keeps a refrigerator's condenser working against warm air for most of the year, and built-in units sit inside cabinetry with limited airflow. A clear grille and correct sealed-system work matter more here than in a mild climate." },
          { p: "More real jobs, with photos, are on our [repair cases page](/repairs/)." },
        ],
      },
      {
        id: "warranty",
        heading: "Warranty: check first, but not for a unit this age",
        blocks: [
          { p: "The label on this unit is dated August 2007, so it was long past Sub-Zero's warranty periods. If your appliance is newer, check its coverage before paying for a repair. We explain the terms and how to look them up in the [warranty section of our earlier case](" + OLD_CASE + "#warranty), and Sub-Zero keeps the current terms on its [warranty page](" + SZ_WARRANTY + ")." },
          { p: "WeRepairSubZero is an independent company that works on out-of-warranty Sub-Zero appliances and is not affiliated with Sub-Zero. Our repairs carry a 90-day labor warranty and a 1-year parts warranty." },
        ],
      },
      {
        id: "booking",
        heading: "If your Sub-Zero is not cooling",
        blocks: [
          { p: "These details make the first visit faster:" },
          { list: [
            "The model number from the rating label, and which unit it is if you have two.",
            "Which section is affected: fresh food, freezer or both.",
            "Any message or code on the display.",
            "Whether the unit has had a sealed-system repair before, and roughly when.",
            "A photo of the thermometer reading.",
          ] },
          { p: "To set up a visit, [book online](/book/) or call (346) 413-8813. See also our [Sub-Zero repair and maintenance services](/#services)." },
        ],
      },
      {
        id: "faq",
        heading: "Frequently asked questions",
        blocks: [
          { h3: "Does a Sub-Zero really have more than one compressor?" },
          { p: "Units with a dual refrigeration system, such as the 736TC, have a separate sealed system and compressor for the refrigerator and for the freezer. Two such units side by side have four." },
          { h3: "My refrigerator runs all the time but never gets cold. Is it the compressor?" },
          { p: "Maybe, but not necessarily. A dirty condenser, a door that does not seal, a defrost problem or a sealed-system fault can all look the same from outside. It takes a diagnosis to tell them apart." },
          { h3: "Can you just add refrigerant?" },
          { p: "No. A sealed system does not consume refrigerant. If the amount is low, something is leaking or wrong, and it has to be fixed first. The amounts on these labels are only a few ounces, so they are charged by weight." },
          { h3: "Is a unit from 2007 worth repairing?" },
          { p: "It depends on the unit, and a diagnosis answers it. In this case the cabinet and the rest of the systems were sound, and with correct sealed systems and new original compressors the unit started cooling normally again." },
          { h3: "Do you work on two Sub-Zero units installed side by side?" },
          { p: "Yes. Each unit has its own model label and its own systems, so we diagnose them one at a time and tell you which unit and which section has the problem." },
        ],
      },
    ],
  },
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
          { p: "Our diagnostic visit is $120, and the fee is applied toward the work if you proceed with the repair. Repairs carry a 90-day labor warranty and a 1-year parts warranty. You can read [who we are and how we work](/about/) before booking." },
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
