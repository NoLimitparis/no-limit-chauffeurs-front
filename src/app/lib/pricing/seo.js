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

// Cheapest price (column 0 = airport transfer, 1 = hourly) of a city of the grid.
const lowestCity = (countryId, cityName, column) => {
  const city = COUNTRIES.find((c) => c.id === countryId).cities.find((c) => c.name === cityName);
  return Math.min(...city.prices.map((p) => p?.[column]).filter((p) => p != null));
};

const lowestTour = (slug) =>
  Math.min(...tourPrices(slug).prices.map((p) => p.price));

// French: "1 450 €"; Italian: "1450 €"; Portuguese (Brazil): "€ 1.450"; German: "1.450 €"; Dutch: "€ 1.450"; Russian: "1 450 €"; English and Chinese: "€1,450".
// Turkish: "1.450 €", like the price labels and PDFs (Intl would write "€1.450").
export function formatPrice(value, locale) {
  if (locale === "tr") return `${Math.round(value).toLocaleString("tr-TR")}\u00a0€`;
  return new Intl.NumberFormat({ fr: "fr-FR", it: "it-IT", es: "es-ES", pt: "pt-BR", de: "de-DE", nl: "nl-NL", ru: "ru-RU" }[locale] ?? "en-GB", {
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
    // Italian pages (SEO report "Version italienne"): Milan = Malpensa row, Rome = Fiumicino row.
    malpensaFrom: formatPrice(lowestCity("italy", "Milan", 0), locale),
    fiumicinoFrom: formatPrice(lowestCity("italy", "Rome", 0), locale),
    italyHourlyFrom: formatPrice(lowestCity("italy", "Milan", 1), locale),
    // Spanish pages (SEO report "Version espagnole"): Madrid = Barajas row, Barcelona = El Prat row,
    // Marbella = Málaga airport row, Ibiza = airport ↔ Ibiza Town row.
    madridFrom: formatPrice(lowestCity("spain", "Madrid", 0), locale),
    barcelonaFrom: formatPrice(lowestCity("spain", "Barcelona", 0), locale),
    marbellaFrom: formatPrice(lowestCity("spain", "Marbella", 0), locale),
    ibizaFrom: formatPrice(lowestCity("spain", "Ibiza", 0), locale),
    spainAirportFrom: formatPrice(Math.min(...["Madrid", "Barcelona", "Marbella", "Ibiza"].map((c) => lowestCity("spain", c, 0))), locale),
    spainHourlyFrom: formatPrice(lowestCity("spain", "Madrid", 1), locale),
  };
}
