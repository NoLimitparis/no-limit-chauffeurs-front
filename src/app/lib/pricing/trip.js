// Point-to-point trip quote (France), computed from the price grid in rates.js (never typed by hand):
// price = kilometres × rate per kilometre of the vehicle, VAT included, never below the minimum fare.
// Minimum fare = the grid's transfer price of the city close to the departure or the arrival
// (the higher of the two), Paris elsewhere.
import { COUNTRIES, VEHICLES, EXTRA_KILOMETRE_RATES } from "./rates";

// Rate per kilometre in VEHICLES order.
export const TRIP_KILOMETRE_RATES = EXTRA_KILOMETRE_RATES;

const france = COUNTRIES.find((country) => country.id === "france");

// A trip starting or ending within CITY_RADIUS_KM of one of these cities uses its transfer price.
const CITY_RADIUS_KM = 40;
const CITY_POSITIONS = {
  Paris: [48.8566, 2.3522],
  Monaco: [43.7384, 7.4246],
  Cannes: [43.5528, 7.0174],
  "Saint-Tropez": [43.2677, 6.6407],
  Bordeaux: [44.8378, -0.5792],
  Courchevel: [45.4153, 6.6347],
  Megève: [45.8567, 6.6175],
};

// Straight-line distance in kilometres between two [lat, lon] points.
function straightKm([lat1, lon1], [lat2, lon2]) {
  const rad = Math.PI / 180;
  const h =
    Math.sin(((lat2 - lat1) * rad) / 2) ** 2 +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

function nearestCity(place) {
  const near = france.cities
    .map((city) => ({ city, km: straightKm([place.lat, place.lon], CITY_POSITIONS[city.name]) }))
    .filter(({ km }) => km <= CITY_RADIUS_KM)
    .sort((a, b) => a.km - b.km)[0];
  return near?.city;
}

// Price of every vehicle offered for a trip. from/to: { label, lat, lon }, km: road distance.
export function tripQuotes(from, to, km) {
  if (!from || !to || !(km > 0)) return null;
  const near = [nearestCity(from), nearestCity(to)].filter(Boolean);
  const cities = near.length ? [...new Set(near)] : [france.cities.find((c) => c.name === "Paris")];
  const distance = Math.ceil(km);
  const vehicles = VEHICLES.map((vehicle, i) => {
    // null in the grid = vehicle not offered in that city.
    if (cities.some((city) => !city.prices[i])) return null;
    const minimum = Math.max(...cities.map((city) => city.prices[i][0]));
    const byDistance = Math.round(distance * TRIP_KILOMETRE_RATES[i]);
    return { ...vehicle, price: Math.max(minimum, byDistance), isMinimum: minimum >= byDistance };
  }).filter(Boolean);
  return {
    km: distance,
    vehicles,
    vat: france.vat,
    seasons: cities.filter((city) => city.season).map((city) => city.season),
  };
}

// The chosen trip goes to the contact form through the browser's session storage, never through
// the address of the page: a pick-up address is personal and must not end up in statistics.
const STORAGE_KEY = "nlc-trip";

export function saveTrip(trip) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(trip));
  } catch {
    // Storage refused by the browser: the form simply opens empty.
  }
}

export function readTrip() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}
