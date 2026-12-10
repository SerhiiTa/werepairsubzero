// Shared data for the north-of-Houston area pages (Montgomery County cluster).
// Model numbers and years come from Sub-Zero's published model timelines
// (500 Series: 1987-2003, 600 Series: 1996-2009, 700 Series: 1994-2015).
// Do not add a model here without checking it against those timelines.

export const OLDER_MODELS = [
  { series: "500 Series", models: "501R, 501F, 511, 532, 542, 550, 561, 590", years: "1987 to 2003 (561 through 2003; 501, 511, 532, 542, 550, 590 through 1996)" },
  { series: "600 Series", models: "601R, 601F, 611, 632, 642, 650, 680, 685, 690, 695", years: "1996 to 2009 (680 and 690 through 2004; 685 and 695 made 2004 to 2008)" },
  { series: "700 Series", models: "700BR, 700BF, 700BC, 700TR, 700TF, 700TC, 736TR, 736TFI, 736TC", years: "1994 to 2015 (736TC made 2004 to 2014)" },
];

export const NORTH_AREAS = [
  { name: "Conroe", zips: "77301, 77302, 77303, 77304, 77305, 77306", href: "/conroe/" },
  { name: "Magnolia", zips: "77354, 77355", href: "/magnolia/" },
  { name: "Montgomery", zips: "77316, 77356", href: "/montgomery/" },
  { name: "Spring", zips: "77373 to 77379", href: "/spring/" },
  { name: "The Woodlands", zips: "77380 to 77389", href: "/the-woodlands/" },
];

// Per-model facts. Years come from Sub-Zero's model timelines; capacities (cu ft) from
// Sub-Zero's 500 and 600 Series storage capacity pages. Add a model only after checking both.
const MODEL_DB: Record<string, { series: string; years: string; note?: string }> = {
  "501R": { series: "500 Series", years: "1987 to 1996", note: "refrigerator only, 20 cu ft" },
  "501F": { series: "500 Series", years: "1987 to 1996", note: "freezer only, 19.2 cu ft" },
  "511": { series: "500 Series", years: "1987 to 1996", note: "refrigerator 12.7 cu ft, freezer 5.2 cu ft" },
  "532": { series: "500 Series", years: "1987 to 1996", note: "refrigerator 18.8 cu ft, freezer 11.2 cu ft" },
  "542": { series: "500 Series", years: "1987 to 1996", note: "refrigerator 16 cu ft, freezer 9.2 cu ft" },
  "550": { series: "500 Series", years: "1987 to 1996", note: "refrigerator 15.7 cu ft, freezer 6.4 cu ft" },
  "561": { series: "500 Series", years: "1987 to 2003", note: "refrigerator 12.5 cu ft, freezer 8.9 cu ft" },
  "590": { series: "500 Series", years: "1987 to 1996", note: "refrigerator 18.2 cu ft, freezer 11.2 cu ft" },
  "601R": { series: "600 Series", years: "1996 to 2009", note: "refrigerator only, 19.9 cu ft" },
  "611": { series: "600 Series", years: "1996 to 2008", note: "refrigerator 12.7 cu ft, freezer 3.9 cu ft" },
  "632": { series: "600 Series", years: "1996 to 2008", note: "refrigerator 18.9 cu ft, freezer 9.8 cu ft" },
  "642": { series: "600 Series", years: "1996 to 2008", note: "refrigerator 16.2 cu ft, freezer 8.2 cu ft" },
  "680": { series: "600 Series", years: "1996 to 2004", note: "refrigerator 15.6 cu ft, freezer 8.2 cu ft" },
  "685": { series: "600 Series", years: "2004 to 2008", note: "refrigerator 15.6 cu ft, freezer 8.2 cu ft" },
  "690": { series: "600 Series", years: "1996 to 2004", note: "refrigerator 18.2 cu ft, freezer 9.8 cu ft" },
  "695": { series: "600 Series", years: "2004 to 2008", note: "refrigerator 18.2 cu ft, freezer 9.8 cu ft" },
  "700BR": { series: "700 Series", years: "1994 to 2013" },
  "700BF": { series: "700 Series", years: "1994 to 2013" },
  "700BC": { series: "700 Series", years: "2004 to 2013" },
  "700TR": { series: "700 Series", years: "1994 to 2013" },
  "700TF": { series: "700 Series", years: "1994 to 2013" },
  "700TC": { series: "700 Series", years: "1994 to 2015" },
  "736TR": { series: "700 Series", years: "2006 to 2013" },
  "736TFI": { series: "700 Series", years: "2009 to 2013" },
  "736TC": { series: "700 Series", years: "2004 to 2014" },
};

export function pickModels(ids: string[]) {
  return ids.map((id) => {
    const m = MODEL_DB[id];
    if (!m) throw new Error(`Unknown model ${id}`);
    return { series: m.series, models: m.note ? `${id} (${m.note})` : id, years: m.years };
  });
}
