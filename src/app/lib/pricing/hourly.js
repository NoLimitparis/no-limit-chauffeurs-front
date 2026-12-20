// Hourly chauffeur quote, computed from the price grid in rates.js (never typed by hand):
// price = hours × hourly rate of the vehicle in that city, VAT included;
// included kilometres = hours × INCLUDED_KM_PER_HOUR.
import { COUNTRIES, VEHICLES, EXTRA_KILOMETRE_RATES, INCLUDED_KM_PER_HOUR, minimumHours } from "./rates";

// Longest booking offered in the calculator (a full day).
export const MAX_HOURS = 24;

export function findCity(cityName) {
  for (const country of COUNTRIES) {
    const city = country.cities.find((c) => c.name === cityName);
    if (city) return { country, city };
  }
  return null;
}

// Vehicles offered in that city for hourly bookings, with their rate and minimum duration.
export function hourlyVehicles(cityName) {
  const found = findCity(cityName);
  if (!found) return [];
  const { city } = found;
  return VEHICLES.map((vehicle, i) => {
    const prices = city.prices[i];
    if (!prices) return null;
    return {
      ...vehicle,
      rate: prices[1],
      min: minimumHours(city, vehicle),
      extraKmRate: EXTRA_KILOMETRE_RATES[i],
    };
  }).filter(Boolean);
}

// Quote for a city, a vehicle id and a number of hours; the hours are brought within
// the vehicle's minimum and MAX_HOURS. Returns null when the vehicle is not offered there.
export function hourlyQuote(cityName, vehicleId, hours) {
  const vehicle = hourlyVehicles(cityName).find((v) => v.id === vehicleId);
  if (!vehicle) return null;
  const wanted = Math.round(Number(hours)) || vehicle.min;
  const h = Math.min(MAX_HOURS, Math.max(vehicle.min, wanted));
  return {
    vehicle,
    hours: h,
    price: h * vehicle.rate,
    includedKm: h * INCLUDED_KM_PER_HOUR,
    vat: findCity(cityName).country.vat,
    season: findCity(cityName).city.season,
  };
}

// Finds the booking form's vehicle option (built from Strapi, e.g. "Mercedes-Benz Classe E",
// "Mercedes-Maybach S-Klasse", "Range Rover") that matches a vehicle id of the price grid.
const letter = (l) => new RegExp(`(^|[\\s-])${l}([\\s-]|$)`, "i");
export function matchBookingVehicle(options, vehicleId) {
  const notMaybach = (o) => !/maybach/i.test(o);
  const tests = {
    "e-class": (o) => notMaybach(o) && letter("E").test(o.replace(/^Mercedes-Benz/i, "")),
    "s-class": (o) => notMaybach(o) && letter("S").test(o.replace(/^Mercedes-Benz/i, "")),
    "v-class": (o) => notMaybach(o) && letter("V").test(o.replace(/^Mercedes-Benz/i, "")),
    "range-rover": (o) => /range\s*rover/i.test(o),
    maybach: (o) => /maybach/i.test(o),
  };
  const test = tests[vehicleId];
  return (test && options.find(test)) || "";
}
