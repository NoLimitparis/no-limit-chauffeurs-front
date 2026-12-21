// Strapi locale of a site language. The Indian version (/en-in/) is written in English:
// it reads the English Strapi entries (countries, cities, vehicles), so no Strapi locale is needed for it.
const STRAPI_LOCALE = { "en-in": "en" };

export const strapiLocale = (locale) => STRAPI_LOCALE[locale] ?? locale;
