// Airport transfer quote, read from the price grid in rates.js (never typed by hand):
// price = transfer price of the vehicle in the airport's city, VAT included, either way.
import { VEHICLES } from "./rates";
import { findCity } from "./hourly";

// Airports with a price calculator: slug → city of rates.js whose reference transfer covers that
// airport ("CDG / Orly / Le Bourget" for Paris), English name, and key used by the ICU selects.
export const TRANSFER_AIRPORTS = {
  "charles-de-gaulle": { city: "Paris", name: "Charles de Gaulle", id: "cdg" },
  "orly": { city: "Paris", name: "Orly", id: "orly" },
  "le-bourget": { city: "Paris", name: "Le Bourget", id: "lebourget" },
};

// Vehicles offered for transfers from that airport, with their price.
export function transferVehicles(airportSlug) {
  const found = findCity(TRANSFER_AIRPORTS[airportSlug]?.city);
  if (!found) return [];
  return VEHICLES.map((vehicle, i) => {
    const prices = found.city.prices[i];
    return prices && { ...vehicle, price: prices[0] };
  }).filter(Boolean);
}

// Quote for an airport, a vehicle id and a direction ("from" or "to" the airport).
// Returns null for an airport without calculator or a vehicle not offered there.
export function transferQuote(airportSlug, vehicleId, direction) {
  const vehicle = transferVehicles(airportSlug).find((v) => v.id === vehicleId);
  if (!vehicle) return null;
  const airport = TRANSFER_AIRPORTS[airportSlug];
  const { country, city } = findCity(airport.city);
  return {
    airport,
    vehicle,
    direction: direction === "to" ? "to" : "from",
    price: vehicle.price,
    vat: country.vat,
    season: city.season,
  };
}

// "Orly → Paris" or "Paris → Orly", with the names already translated.
export const transferRoute = (direction, airport, city) =>
  direction === "to" ? `${city} → ${airport}` : `${airport} → ${city}`;
