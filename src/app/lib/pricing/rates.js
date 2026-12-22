// Starting prices shown on /[locale]/pricing, VAT included, in euros.
// Source: "Grille tarifaire No Limit Chauffeur" (9 December 2026, Paris updated 17 December 2026).
// Each city lists [airport transfer, hourly rate] per vehicle, in VEHICLES order.
// null = vehicle not offered in that city.

export const VEHICLES = [
  {
    id: "e-class",
    name: "E-Class",
    details: "Mercedes · 2 to 3 passengers, 2 to 3 suitcases",
    minHours: 2,
  },
  {
    id: "v-class",
    name: "V-Class",
    details: "Mercedes · 3 to 7 passengers, 2 to 6 suitcases",
    minHours: 4,
  },
  {
    id: "s-class",
    name: "S-Class",
    details: "Mercedes · 2 to 3 passengers, up to 3 suitcases",
    minHours: 4,
  },
  {
    id: "range-rover",
    name: "Range Rover",
    details: "2 to 3 passengers, 2 to 3 suitcases",
    minHours: 6,
  },
  {
    id: "maybach",
    name: "Maybach",
    details: "Mercedes · 2 to 3 passengers, up to 3 suitcases",
    minHours: 6,
  },
];

const SUMMER = "June to September, +20%.";
const ALPS = "mid-December to March, +20%.";

export const COUNTRIES = [
  {
    id: "france",
    name: "France",
    vat: "10%",
    cities: [
      {
        name: "Paris",
        route: "CDG / Orly / Le Bourget",
        prices: [[120, 90], [160, 105], [190, 130], [350, 160], [605, 310]],
      },
      {
        name: "Monaco",
        route: "Nice airport",
        prices: [[180, 110], [200, 130], [255, 155], [420, 245], [495, 310]],
        season: SUMMER,
        events: "Formula 1 Grand Prix and Monaco Yacht Show.",
      },
      {
        name: "Cannes",
        route: "Nice airport",
        prices: [[165, 110], [190, 130], [245, 155], [400, 200], [475, 310]],
        season: SUMMER,
        events: "Cannes Film Festival, MIPIM, MIPCOM and Cannes Lions.",
      },
      {
        name: "Saint-Tropez",
        route: "Toulon-Hyères airport",
        prices: [[235, 110], [265, 130], [330, 155], [465, 200], [575, 310]],
        season: SUMMER,
      },
      {
        name: "Bordeaux",
        route: "Mérignac / Saint-Jean station",
        prices: [[135, 90], [145, 100], [190, 125], [495, 200], null],
      },
      {
        name: "Courchevel",
        route: "Chambéry airport",
        prices: [null, [420, 135], [530, 165], [685, 245], null],
        season: ALPS,
      },
      {
        name: "Megève",
        route: "Geneva airport",
        prices: [null, [345, 135], [440, 165], [575, 245], null],
        season: ALPS,
      },
    ],
  },
  {
    id: "switzerland",
    name: "Switzerland",
    vat: "8.1%",
    cities: [
      {
        name: "Geneva",
        route: "Geneva airport",
        prices: [[180, 145], [200, 170], [260, 215], [450, 290], [570, 380]],
      },
      {
        name: "Zurich",
        route: "Zurich airport",
        prices: [[180, 145], [200, 170], [260, 215], [450, 290], [570, 380]],
      },
      {
        name: "Gstaad",
        route: "Geneva airport",
        prices: [null, [925, 170], [1125, 215], [1365, 290], null],
        season: "20 December to 5 January and February, +20%.",
      },
    ],
  },
  {
    id: "spain",
    name: "Spain",
    vat: "10%",
    cities: [
      {
        name: "Madrid",
        route: "Barajas airport",
        prices: [[155, 95], [180, 105], [220, 165], [420, 190], [605, 355]],
      },
      {
        name: "Barcelona",
        route: "El Prat airport",
        prices: [[155, 95], [180, 105], [220, 165], [420, 190], [605, 355]],
        events: "Mobile World Congress and Formula 1.",
      },
      {
        name: "Marbella",
        route: "Málaga airport",
        prices: [[165, 100], [220, 125], [245, 165], [355, 190], [420, 245]],
        season: SUMMER,
      },
      {
        name: "Ibiza",
        route: "Airport ↔ Ibiza Town",
        prices: [[145, 110], [190, 145], [235, 165], [365, 220], null],
        season: SUMMER,
      },
    ],
  },
  {
    id: "italy",
    name: "Italy",
    vat: "10%",
    cities: [
      {
        name: "Milan",
        route: "Malpensa",
        prices: [[210, 100], [235, 110], [310, 165], [495, 200], [660, 355]],
        events: "Fashion Week and Design Week.",
      },
      {
        name: "Rome",
        route: "Fiumicino",
        prices: [[165, 100], [190, 110], [245, 165], [440, 200], [605, 355]],
      },
      {
        name: "Florence",
        route: "Florence airport",
        prices: [[135, 100], [155, 110], [200, 165], [385, 200], [530, 355]],
      },
      {
        name: "Lake Como",
        route: "Malpensa ↔ Como",
        prices: [[255, 100], [290, 125], [375, 165], [550, 210], [715, 355]],
        season: SUMMER,
      },
      {
        name: "Portofino",
        route: "Genoa airport",
        prices: [[245, 105], [290, 130], [355, 165], [530, 245], [660, 355]],
        season: SUMMER,
      },
      {
        name: "Sardinia",
        route: "Olbia ↔ Porto Cervo",
        prices: [[200, 110], [245, 145], [310, 165], [465, 245], [605, 355]],
        season: SUMMER,
      },
      {
        name: "La Maddalena",
        route: "Olbia ↔ Palau port",
        prices: [[220, 110], [265, 145], [330, 165], [495, 245], null],
        season: SUMMER,
      },
    ],
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    vat: "20%",
    cities: [
      {
        name: "London",
        route: "Heathrow / London City ↔ central London",
        prices: [[240, 100], [295, 125], [295, 135], [490, 190], [535, 235]],
        minimumHours: {
          "e-class": 4,
          "v-class": 4,
          "s-class": 4,
          "range-rover": 5,
          "maybach": 5,
        },
      },
    ],
  },
];

// Per-vehicle minimum booking durations may vary by city.
export const minimumHours = (city, vehicle) =>
  city.minimumHours?.[vehicle.id] ?? vehicle.minHours;

// Extra kilometres, VAT included, across all destinations.
export const EXTRA_KILOMETRE_RATES = [2.50, 3.00, 3.50, 5.00, 6.00];
export const INCLUDED_KM_PER_HOUR = 20;

// Airport transfers: 60 minutes of waiting are included after the actual landing, then waiting is
// charged by the full hour at these rates, VAT included, once the overrun exceeds a free 15 minutes
// (Yann, 22/12/2026; terms of sale, article 6.3).
export const WAITING_RATES = [60, 60, 90, 90, 90];

// Lowest starting prices across every city, used in the pricing texts
// (e.g. "airport transfers from €135"). Change the grids above and
// these values follow automatically.
const lowest = (vehicleIds, column) => {
  const indexes = vehicleIds.map((id) => VEHICLES.findIndex((v) => v.id === id));
  const values = COUNTRIES.flatMap((country) =>
    country.cities.flatMap((city) =>
      indexes.map((i) => city.prices[i]).filter(Boolean).map((p) => p[column]),
    ),
  );
  return Math.min(...values);
};

const ALL = VEHICLES.map((v) => v.id);

export const formatEuro = (value) => `€${value.toLocaleString("en-GB")}`;

// Pass euroFor(locale) to write the amounts the way the page's language does ("120 €" in French).
export function getStartingPrices(euro = formatEuro) {
  return {
    airportFrom: euro(lowest(ALL, 0)),
    hourlyFrom: euro(lowest(ALL, 1)),
    sClassFrom: euro(lowest(["s-class"], 0)),
    rangeRoverFrom: euro(lowest(["range-rover"], 0)),
    maybachFrom: euro(lowest(["maybach"], 0)),
  };
}
