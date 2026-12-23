// The independent specialists and the parts of the Houston area each one covers.
// Only list a place here after the owner has confirmed who covers it.

export interface Specialist {
  id: string;
  name: string;
  region: string;
  areas: string[];
  /** City page headings (CityData.city) where this specialist is shown. */
  cityPages: string[];
}

export const TEAM: Specialist[] = [
  {
    id: "serhii",
    name: "Serhii",
    region: "West and southwest Houston",
    areas: ["Memorial", "Katy", "Sugar Land", "Richmond", "Fulshear"],
    cityPages: ["Memorial", "Katy", "Sugar Land"],
  },
  {
    id: "dmitro",
    name: "Dmitro",
    region: "North of Houston",
    areas: ["The Woodlands", "Conroe"],
    cityPages: ["The Woodlands", "Conroe"],
  },
  {
    id: "alex-z",
    name: "Alex Z.",
    region: "Central and north Houston",
    areas: ["Spring", "Uptown", "Downtown", "Magnolia", "Montgomery"],
    cityPages: ["Spring", "Galleria and Uptown", "Magnolia", "Montgomery"],
  },
  {
    id: "alex",
    name: "Alex",
    region: "South Houston to Galveston",
    areas: ["Pasadena", "Pearland", "other cities down to Galveston"],
    cityPages: [],
  },
];

export const specialistForCity = (city: string) => TEAM.find((t) => t.cityPages.includes(city));
