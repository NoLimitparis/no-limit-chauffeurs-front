// Prices quoted in page titles and meta descriptions (e.g. "À partir de 120 € TTC").
// They are read from the price grids in rates.js and tours.js, so a change to
// the grids updates the SEO texts too. Never write a price by hand in messages/*.json:
// use the placeholders below instead ({airportFrom}, {hourlyFrom}, …).
import { COUNTRIES, VEHICLES, INCLUDED_KM_PER_HOUR } from "./rates";
import { tourPrices } from "./tours";

const paris = COUNTRIES.find((c) => c.id === "france").cities.find(
  (c) => c.name === "Paris",
);

const lowestParis = (column) =>
  Math.min(
    ...VEHICLES.map((_, i) => paris.prices[i]?.[column]).filter(
      (p) => p != null,
    ),
  );

const lowestTour = (slug) =>
  Math.min(...tourPrices(slug).prices.map((p) => p.price));

// French: "1 450 €"; English: "€1,450".
export function formatPrice(value, locale) {
  return new Intl.NumberFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

// Values to pass to t() for every metadata title or description.
export function seoValues(locale) {
  return {
    airportFrom: formatPrice(lowestParis(0), locale),
    hourlyFrom: formatPrice(lowestParis(1), locale),
    includedKm: INCLUDED_KM_PER_HOUR,
    ddayFrom: formatPrice(lowestTour("normandy-tours-from-paris"), locale),
    champagneFrom: formatPrice(lowestTour("champagne"), locale),
    years: new Date().getFullYear() - 2008,
  };
}
