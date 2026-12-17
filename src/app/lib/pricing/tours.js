// Private tour starting prices, VAT included, computed from the Paris hourly
// rates in rates.js: hours × hourly rate, 20 km included per hour, extra
// kilometres at the vehicle's per-km rate, rounded up to the next €10.
// Keep in sync with the downloadable PDFs in /public/tours/rates.
import { COUNTRIES, VEHICLES, EXTRA_KILOMETRE_RATES, INCLUDED_KM_PER_HOUR } from "./rates";

export const TOURS_RATES_PDF = {
  en: "/tours/rates/no-limit-chauffeur-private-tours-rates-en.pdf",
  fr: "/tours/rates/no-limit-chauffeur-private-tours-rates-fr.pdf",
};

export const TOURS = {
  "normandy-dday-tours": { name: "Normandy D-Day Tours", departure: "Paris", hours: 13, km: 650 },
  "normandy-tours-from-paris": { name: "Normandy Tours from Paris", departure: "Paris", hours: 13, km: 650 },
  "private-normandy-tours": { name: "Private Normandy Tours", departure: "Paris", hours: 13, km: 650 },
  "omaha-beach": { name: "Omaha Beach", departure: "Paris", hours: 13, km: 620 },
  "american-cemetery-normandy": { name: "American Cemetery", departure: "Paris", hours: 12, km: 600 },
  "utah-beach": { name: "Utah Beach", departure: "Paris", hours: 14, km: 720 },
  "gold-beach": { name: "Gold Beach", departure: "Paris", hours: 12, km: 580 },
  champagne: { name: "Champagne wine tour", departure: "Paris", hours: 10, km: 330 },
  "loire-valley": { name: "Loire Valley wine tour", departure: "Paris", hours: 12, km: 500 },
  normandy: { name: "Normandy cider & Calvados tour", departure: "Paris", hours: 11, km: 450 },
  burgundy: { name: "Burgundy wine tour", departure: "Beaune or Dijon", hours: 8, km: 160 },
  bordeaux: { name: "Bordeaux wine tour", departure: "Bordeaux", hours: 8, km: 160 },
  alsace: { name: "Alsace wine tour", departure: "Colmar or Strasbourg", hours: 8, km: 160 },
  beaujolais: { name: "Beaujolais wine tour", departure: "Lyon", hours: 8, km: 160 },
  "rhone-valley": { name: "Rhône Valley wine tour", departure: "Lyon or Avignon", hours: 8, km: 200 },
  provence: { name: "Provence wine tour", departure: "Aix-en-Provence or Avignon", hours: 8, km: 200 },
  languedoc: { name: "Languedoc wine tour", departure: "Montpellier", hours: 8, km: 200 },
};

const paris = COUNTRIES.find((c) => c.id === "france").cities.find((c) => c.name === "Paris");

export function tourPrices(slug) {
  const tour = TOURS[slug];
  if (!tour) return null;
  const included = tour.hours * INCLUDED_KM_PER_HOUR;
  const extraKm = Math.max(0, tour.km - included);
  const prices = VEHICLES.map((vehicle, i) => {
    const hourly = paris.prices[i]?.[1];
    if (hourly == null) return null;
    const total = tour.hours * hourly + extraKm * EXTRA_KILOMETRE_RATES[i];
    return { vehicle, price: Math.ceil(total / 10) * 10 };
  }).filter(Boolean);
  return { ...tour, included, extraKm, prices };
}
