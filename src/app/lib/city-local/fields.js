// Reading the optional local fields of a Strapi city (see the City model in
// the backend repository). JSON fields can come back as a string or as data.

const parse = (value) => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

// [{ trajet, duree }]
export const cityRoutes = (city) => {
  const list = parse(city?.trajets_populaires);
  return Array.isArray(list) ? list.filter((r) => r?.trajet && r?.duree) : [];
};

// [{ question, answer }]
export const cityFaq = (city) => {
  const list = parse(city?.faq_ville);
  return Array.isArray(list) ? list.filter((f) => f?.question && f?.answer) : [];
};

// texte_ville: paragraphs separated by a blank line.
export const cityParagraphs = (text) =>
  typeof text === "string"
    ? text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    : [];

export const hasCityLocal = (city) =>
  Boolean(
    cityParagraphs(city?.texte_ville).length ||
      (city?.aeroport_principal && city?.temps_aeroport) ||
      city?.quartiers_cles ||
      city?.hotels_cles ||
      city?.conseil_local ||
      cityRoutes(city).length ||
      cityFaq(city).length,
  );
