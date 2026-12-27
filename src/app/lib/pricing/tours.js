// Private tour starting prices, VAT included, computed from the Paris hourly
// rates in rates.js: hours × hourly rate, 20 km included per hour, extra
// kilometres at the vehicle's per-km rate, rounded up to the next €10.
// Tours departing from Paris use all-inclusive fixed prices (tolls included),
// aligned on the market (17 Dec 2026): `fixed` = [E, V, S, Range Rover, Maybach].
// Keep in sync with the downloadable PDFs in /public/tours/rates.
import { COUNTRIES, VEHICLES, EXTRA_KILOMETRE_RATES, INCLUDED_KM_PER_HOUR } from "./rates";

// One PDF per language (built with scripts/tours-rates/tours_rates_pdf.py, see docs/TRADUCTIONS.md).
export const TOURS_RATES_PDF = {
  en: "/tours/rates/no-limit-chauffeur-private-tours-rates-en.pdf",
  fr: "/tours/rates/no-limit-chauffeur-private-tours-rates-fr.pdf",
  it: "/tours/rates/no-limit-chauffeur-private-tours-rates-it.pdf",
  es: "/tours/rates/no-limit-chauffeur-private-tours-rates-es.pdf",
  pt: "/tours/rates/no-limit-chauffeur-private-tours-rates-pt.pdf",
  de: "/tours/rates/no-limit-chauffeur-private-tours-rates-de.pdf",
  nl: "/tours/rates/no-limit-chauffeur-private-tours-rates-nl.pdf",
  ru: "/tours/rates/no-limit-chauffeur-private-tours-rates-ru.pdf",
  zh: "/tours/rates/no-limit-chauffeur-private-tours-rates-zh.pdf",
  ko: "/tours/rates/no-limit-chauffeur-private-tours-rates-ko.pdf",
  ja: "/tours/rates/no-limit-chauffeur-private-tours-rates-ja.pdf",
  tr: "/tours/rates/no-limit-chauffeur-private-tours-rates-tr.pdf",
  ar: "/tours/rates/no-limit-chauffeur-private-tours-rates-ar.pdf",
};

// The two tour rate PDFs offered for download, as [language, href] pairs, the
// label of each being TourPricing.dl_<language>. Same rule as the CGV:
// - English and French pages: English, then French.
// - Any other language with its own PDF: that language, then English.
export function toursRatesDownloads(locale) {
  if (locale !== "en" && locale !== "fr" && TOURS_RATES_PDF[locale]) {
    return [[locale, TOURS_RATES_PDF[locale]], ["en", TOURS_RATES_PDF.en]];
  }
  return [["en", TOURS_RATES_PDF.en], ["fr", TOURS_RATES_PDF.fr]];
}

export const TOURS = {
  "normandy-dday-tours": { name: "Normandy D-Day Tours", departure: "Paris", hours: 13, km: 650, fixed: [1450, 1790, 2290, 2990, 4790] },
  "normandy-tours-from-paris": { name: "Normandy Tours from Paris", departure: "Paris", hours: 13, km: 650, fixed: [1450, 1790, 2290, 2990, 4790] },
  "private-normandy-tours": { name: "Private Normandy Tours", departure: "Paris", hours: 13, km: 650, fixed: [1450, 1790, 2290, 2990, 4790] },
  "omaha-beach": { name: "Omaha Beach", departure: "Paris", hours: 13, km: 620, fixed: [1450, 1790, 2290, 2990, 4790] },
  "american-cemetery-normandy": { name: "American Cemetery", departure: "Paris", hours: 12, km: 600, fixed: [1450, 1790, 2290, 2990, 4790] },
  "utah-beach": { name: "Utah Beach", departure: "Paris", hours: 14, km: 720, fixed: [1450, 1790, 2290, 2990, 4790] },
  "gold-beach": { name: "Gold Beach", departure: "Paris", hours: 12, km: 580, fixed: [1450, 1790, 2290, 2990, 4790] },
  champagne: { name: "Champagne wine tour", departure: "Paris", hours: 10, km: 330, fixed: [1270, 1480, 1800, 2290, 3920] },
  "loire-valley": { name: "Loire Valley wine tour", departure: "Paris", hours: 12, km: 500, fixed: [1780, 2090, 2520, 3270, 5330] },
  normandy: { name: "Normandy cider & Calvados tour", departure: "Paris", hours: 11, km: 450, fixed: [1610, 1890, 2280, 2950, 4830] },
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
    if (tour.fixed) return { vehicle, price: tour.fixed[i] };
    const total = tour.hours * hourly + extraKm * EXTRA_KILOMETRE_RATES[i];
    return { vehicle, price: Math.ceil(total / 10) * 10 };
  }).filter(Boolean);
  return { ...tour, included, extraKm, prices };
}
