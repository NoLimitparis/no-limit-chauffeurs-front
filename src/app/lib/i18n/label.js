// Translates a fixed English data label (city, route, season…) through the
// "PricingData" messages; the key is the slug of the English text. Falls back
// to the English text when no translation exists.
export const labelKey = (text) =>
  text
    .toLowerCase()
    .replace(/[éè]/g, "e")
    .replace(/á/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function label(t, group, text) {
  if (!text) return text;
  const key = `${group}.${labelKey(text)}`;
  return t.has(key) ? t(key) : text;
}

// Languages that write the euro sign after the amount, with their number format.
const AFTER = { fr: "fr-FR", it: "it-IT", es: "es-ES", de: "de-DE", ru: "ru-RU", tr: "tr-TR" };

// Brazilian Portuguese and Dutch write the euro sign first, with Brazilian number format: "€ 1.450".
const BEFORE = { pt: "pt-BR", nl: "nl-NL" };

// A no-break space keeps the euro sign on the same line as the amount.
// "€1,450" in English and Chinese, "1 450 €" in French, "1450 €" in Italian and Spanish, "1.450 €" in German and Turkish, "€ 1.450" in Portuguese and Dutch.
export const euroFor = (locale) => (value) =>
  AFTER[locale]
    ? `${value.toLocaleString(AFTER[locale])}\u00a0€`
    : BEFORE[locale]
      ? `€\u00a0${value.toLocaleString(BEFORE[locale])}`
      : `€${value.toLocaleString("en-GB")}`;

// Per-kilometre rates with cents: "€2.50" in English, "2,50 €" in French, Italian, Spanish and German, "€ 2,50" in Portuguese and Dutch.
export const euroCentsFor = (locale) => (value) =>
  AFTER[locale]
    ? `${value.toFixed(2).replace(".", ",")}\u00a0€`
    : BEFORE[locale]
      ? `€\u00a0${value.toFixed(2).replace(".", ",")}`
      : `€${value.toFixed(2)}`;
