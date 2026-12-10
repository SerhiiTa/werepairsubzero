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
