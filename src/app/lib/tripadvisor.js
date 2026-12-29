// Tripadvisor listing: address, rating and number of reviews shown on the site.
// Update RATING and REVIEW_COUNT here when they change on the listing, always
// with the real figures: visitors can check them in one click.

export const RATING = 5;
export const REVIEW_COUNT = 4;

const LISTING_PATH =
  "/Attraction_Review-g187147-d34667152-Reviews-No_Limit_Chauffeur_Paris-Paris_Ile_de_France.html";

// Tripadvisor site in the visitor's language; the others go to tripadvisor.com.
const DOMAINS = {
  "en-in": "www.tripadvisor.in",
  fr: "www.tripadvisor.fr",
  it: "www.tripadvisor.it",
  es: "www.tripadvisor.es",
  pt: "www.tripadvisor.com.br",
  de: "www.tripadvisor.de",
  nl: "www.tripadvisor.nl",
  ru: "www.tripadvisor.ru",
  ko: "www.tripadvisor.co.kr",
  ja: "www.tripadvisor.jp",
  tr: "www.tripadvisor.com.tr",
};

export const tripadvisorUrl = (locale) =>
  `https://${DOMAINS[locale] ?? "www.tripadvisor.com"}${LISTING_PATH}`;
