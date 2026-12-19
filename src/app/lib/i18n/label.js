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

// "€1,450" in English, "1 450 €" in French.
export const euroFor = (locale) => (value) =>
  locale === "fr" ? `${value.toLocaleString("fr-FR")} €` : `€${value.toLocaleString("en-GB")}`;
