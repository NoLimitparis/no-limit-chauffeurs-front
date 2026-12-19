import { defineRouting } from "next-intl/routing";

// French addresses: each page has French words in its URL (SEO report of
// 17/12/2026). Key = internal route (folder under src/app/[locale]), value per
// language. Only routes without parameters are listed: pages built from Strapi
// ([country], [city], fleet/[slug]) keep their slugs in every language.
// A page missing here keeps its English address in every language.
export const pathnames = {
  "/pricing": { en: "/pricing", fr: "/tarifs" },
  "/contact": "/contact",
  "/services/airport-transfer": { en: "/services/airport-transfer", fr: "/transfert-aeroport" },
  "/services/private-chauffeur": { en: "/services/private-chauffeur", fr: "/chauffeur-prive-paris" },
  "/services/luxury-vtc": { en: "/services/luxury-vtc", fr: "/vtc-de-luxe" },
  "/services/hourly-chauffeur": { en: "/services/hourly-chauffeur", fr: "/mise-a-disposition" },
  "/services/wedding-chauffeur": { en: "/services/wedding-chauffeur", fr: "/voiture-mariage-avec-chauffeur" },
  "/airports/charles-de-gaulle": { en: "/airports/charles-de-gaulle", fr: "/aeroports/roissy-charles-de-gaulle" },
  "/airports/orly": { en: "/airports/orly", fr: "/aeroports/orly" },
  "/airports/le-bourget": { en: "/airports/le-bourget", fr: "/aeroports/le-bourget" },
  "/airports/heathrow": { en: "/airports/heathrow", fr: "/aeroports/londres-heathrow" },
  "/airports/gatwick": { en: "/airports/gatwick", fr: "/aeroports/londres-gatwick" },
  "/airports/luton": { en: "/airports/luton", fr: "/aeroports/londres-luton" },
  "/airports/london-city": { en: "/airports/london-city", fr: "/aeroports/london-city" },
  "/airports/london-stansted": { en: "/airports/london-stansted", fr: "/aeroports/londres-stansted" },
  "/airports/fiumicino": { en: "/airports/fiumicino", fr: "/aeroports/rome-fiumicino" },
  "/airports/ciampino": { en: "/airports/ciampino", fr: "/aeroports/rome-ciampino" },
  "/airports/malpensa": { en: "/airports/malpensa", fr: "/aeroports/milan-malpensa" },
  "/airports/linate": { en: "/airports/linate", fr: "/aeroports/milan-linate" },
  "/airports/bergamo": { en: "/airports/bergamo", fr: "/aeroports/bergame" },
  "/airports/el-prat": { en: "/airports/el-prat", fr: "/aeroports/barcelone-el-prat" },
  "/airports/sabadell": { en: "/airports/sabadell", fr: "/aeroports/sabadell" },
  "/dday": { en: "/dday", fr: "/excursions" },
  "/dday/normandy-dday-tours": { en: "/dday/normandy-dday-tours", fr: "/excursions/plages-du-debarquement" },
  "/dday/normandy-tours-from-paris": { en: "/dday/normandy-tours-from-paris", fr: "/excursions/debarquement-normandie" },
  "/dday/private-normandy-tours": { en: "/dday/private-normandy-tours", fr: "/excursions/normandie-circuit-prive" },
  "/dday/omaha-beach": { en: "/dday/omaha-beach", fr: "/excursions/omaha-beach" },
  "/dday/utah-beach": { en: "/dday/utah-beach", fr: "/excursions/utah-beach" },
  "/dday/gold-beach": { en: "/dday/gold-beach", fr: "/excursions/gold-beach" },
  "/dday/american-cemetery-normandy": { en: "/dday/american-cemetery-normandy", fr: "/excursions/cimetiere-americain-normandie" },
  "/wine-tours/champagne": { en: "/wine-tours/champagne", fr: "/oenotourisme/champagne" },
  "/wine-tours/bordeaux": { en: "/wine-tours/bordeaux", fr: "/oenotourisme/bordeaux" },
  "/wine-tours/burgundy": { en: "/wine-tours/burgundy", fr: "/oenotourisme/bourgogne" },
  "/wine-tours/provence": { en: "/wine-tours/provence", fr: "/oenotourisme/provence" },
  "/wine-tours/loire-valley": { en: "/wine-tours/loire-valley", fr: "/oenotourisme/vallee-de-la-loire" },
  "/wine-tours/alsace": { en: "/wine-tours/alsace", fr: "/oenotourisme/alsace" },
  "/wine-tours/rhone-valley": { en: "/wine-tours/rhone-valley", fr: "/oenotourisme/vallee-du-rhone" },
  "/wine-tours/beaujolais": { en: "/wine-tours/beaujolais", fr: "/oenotourisme/beaujolais" },
  "/wine-tours/languedoc": { en: "/wine-tours/languedoc", fr: "/oenotourisme/languedoc" },
  "/wine-tours/normandy": { en: "/wine-tours/normandy", fr: "/oenotourisme/normandie" },
  "/tours-in-france": { en: "/tours-in-france", fr: "/circuits-en-france" },
  "/professionals/travel-agencies": { en: "/professionals/travel-agencies", fr: "/professionnels/agences-de-voyage" },
  "/professionals/conciergeries": { en: "/professionals/conciergeries", fr: "/professionnels/conciergeries" },
  "/professionals/event-organizers": { en: "/professionals/event-organizers", fr: "/professionnels/organisateurs-evenements" },
  "/professionals/wedding-planners": { en: "/professionals/wedding-planners", fr: "/professionnels/wedding-planners" },
  "/legal-notice": { en: "/legal-notice", fr: "/mentions-legales" },
  "/privacy-policy": { en: "/privacy-policy", fr: "/politique-de-confidentialite" },
  "/general-terms-and-conditions-of-sale": { en: "/general-terms-and-conditions-of-sale", fr: "/cgv" },
  "/terms-and-conditions": { en: "/terms-and-conditions", fr: "/conditions-generales-utilisation" },
  "/sitemap": { en: "/sitemap", fr: "/plan-du-site" },
};

export const routing = defineRouting({
  locales: ["en", "fr"],
  defaultLocale: "en",
  localeDetection: true,
  pathnames,
});

// Address of an internal route in a language, e.g. ("/pricing", "fr") → "/tarifs".
export function localizePath(internalPath: string, locale: string): string {
  const entry = (pathnames as Record<string, string | Record<string, string>>)[internalPath];
  if (!entry) return internalPath;
  return typeof entry === "string" ? entry : entry[locale] ?? internalPath;
}
