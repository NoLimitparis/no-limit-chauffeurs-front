import { defineRouting } from "next-intl/routing";

// French and Italian addresses: each page has words of its language in its URL
// (French SEO report of 17/12/2026; Italian keywords researched 19/12/2026).
// Key = internal route (folder under src/app/[locale]), value per language. Only routes without parameters are listed: pages built from Strapi
// ([country], [city], fleet/[slug]) keep their slugs in every language.
// A page missing here keeps its English address in every language.
export const pathnames = {
  "/pricing": { en: "/pricing", fr: "/tarifs", it: "/prezzi" },
  "/contact": { en: "/contact", fr: "/contact", it: "/contatti" },
  "/services/airport-transfer": { en: "/services/airport-transfer", fr: "/transfert-aeroport", it: "/transfer-aeroporto" },
  "/services/private-chauffeur": { en: "/services/private-chauffeur", fr: "/chauffeur-prive-paris", it: "/autista-privato" },
  "/services/luxury-vtc": { en: "/services/luxury-vtc", fr: "/vtc-de-luxe", it: "/ncc-di-lusso" },
  "/services/hourly-chauffeur": { en: "/services/hourly-chauffeur", fr: "/mise-a-disposition", it: "/autista-a-disposizione" },
  "/services/wedding-chauffeur": { en: "/services/wedding-chauffeur", fr: "/voiture-mariage-avec-chauffeur", it: "/auto-matrimonio-con-autista" },
  "/airports/charles-de-gaulle": { en: "/airports/charles-de-gaulle", fr: "/aeroports/roissy-charles-de-gaulle", it: "/aeroporti/parigi-charles-de-gaulle" },
  "/airports/orly": { en: "/airports/orly", fr: "/aeroports/orly", it: "/aeroporti/parigi-orly" },
  "/airports/le-bourget": { en: "/airports/le-bourget", fr: "/aeroports/le-bourget", it: "/aeroporti/parigi-le-bourget" },
  "/airports/heathrow": { en: "/airports/heathrow", fr: "/aeroports/londres-heathrow", it: "/aeroporti/londra-heathrow" },
  "/airports/gatwick": { en: "/airports/gatwick", fr: "/aeroports/londres-gatwick", it: "/aeroporti/londra-gatwick" },
  "/airports/luton": { en: "/airports/luton", fr: "/aeroports/londres-luton", it: "/aeroporti/londra-luton" },
  "/airports/london-city": { en: "/airports/london-city", fr: "/aeroports/london-city", it: "/aeroporti/london-city" },
  "/airports/london-stansted": { en: "/airports/london-stansted", fr: "/aeroports/londres-stansted", it: "/aeroporti/londra-stansted" },
  "/airports/fiumicino": { en: "/airports/fiumicino", fr: "/aeroports/rome-fiumicino", it: "/aeroporti/roma-fiumicino" },
  "/airports/ciampino": { en: "/airports/ciampino", fr: "/aeroports/rome-ciampino", it: "/aeroporti/roma-ciampino" },
  "/airports/malpensa": { en: "/airports/malpensa", fr: "/aeroports/milan-malpensa", it: "/aeroporti/milano-malpensa" },
  "/airports/linate": { en: "/airports/linate", fr: "/aeroports/milan-linate", it: "/aeroporti/milano-linate" },
  "/airports/bergamo": { en: "/airports/bergamo", fr: "/aeroports/bergame", it: "/aeroporti/bergamo-orio-al-serio" },
  "/airports/el-prat": { en: "/airports/el-prat", fr: "/aeroports/barcelone-el-prat", it: "/aeroporti/barcellona-el-prat" },
  "/airports/sabadell": { en: "/airports/sabadell", fr: "/aeroports/sabadell", it: "/aeroporti/sabadell" },
  "/dday": { en: "/dday", fr: "/excursions", it: "/tour-sbarco-normandia" },
  "/dday/normandy-dday-tours": { en: "/dday/normandy-dday-tours", fr: "/excursions/plages-du-debarquement", it: "/tour-sbarco-normandia/spiagge-dello-sbarco" },
  "/dday/normandy-tours-from-paris": { en: "/dday/normandy-tours-from-paris", fr: "/excursions/debarquement-normandie", it: "/tour-sbarco-normandia/normandia-da-parigi" },
  "/dday/private-normandy-tours": { en: "/dday/private-normandy-tours", fr: "/excursions/normandie-circuit-prive", it: "/tour-sbarco-normandia/tour-privato-normandia" },
  "/dday/omaha-beach": { en: "/dday/omaha-beach", fr: "/excursions/omaha-beach", it: "/tour-sbarco-normandia/omaha-beach" },
  "/dday/utah-beach": { en: "/dday/utah-beach", fr: "/excursions/utah-beach", it: "/tour-sbarco-normandia/utah-beach" },
  "/dday/gold-beach": { en: "/dday/gold-beach", fr: "/excursions/gold-beach", it: "/tour-sbarco-normandia/gold-beach" },
  "/dday/american-cemetery-normandy": { en: "/dday/american-cemetery-normandy", fr: "/excursions/cimetiere-americain-normandie", it: "/tour-sbarco-normandia/cimitero-americano-normandia" },
  "/wine-tours/champagne": { en: "/wine-tours/champagne", fr: "/oenotourisme/champagne", it: "/tour-del-vino/champagne" },
  "/wine-tours/bordeaux": { en: "/wine-tours/bordeaux", fr: "/oenotourisme/bordeaux", it: "/tour-del-vino/bordeaux" },
  "/wine-tours/burgundy": { en: "/wine-tours/burgundy", fr: "/oenotourisme/bourgogne", it: "/tour-del-vino/borgogna" },
  "/wine-tours/provence": { en: "/wine-tours/provence", fr: "/oenotourisme/provence", it: "/tour-del-vino/provenza" },
  "/wine-tours/loire-valley": { en: "/wine-tours/loire-valley", fr: "/oenotourisme/vallee-de-la-loire", it: "/tour-del-vino/valle-della-loira" },
  "/wine-tours/alsace": { en: "/wine-tours/alsace", fr: "/oenotourisme/alsace", it: "/tour-del-vino/alsazia" },
  "/wine-tours/rhone-valley": { en: "/wine-tours/rhone-valley", fr: "/oenotourisme/vallee-du-rhone", it: "/tour-del-vino/valle-del-rodano" },
  "/wine-tours/beaujolais": { en: "/wine-tours/beaujolais", fr: "/oenotourisme/beaujolais", it: "/tour-del-vino/beaujolais" },
  "/wine-tours/languedoc": { en: "/wine-tours/languedoc", fr: "/oenotourisme/languedoc", it: "/tour-del-vino/linguadoca" },
  "/wine-tours/normandy": { en: "/wine-tours/normandy", fr: "/oenotourisme/normandie", it: "/tour-del-vino/normandia" },
  "/tours-in-france": { en: "/tours-in-france", fr: "/circuits-en-france", it: "/tour-in-francia" },
  "/professionals/travel-agencies": { en: "/professionals/travel-agencies", fr: "/professionnels/agences-de-voyage", it: "/professionisti/agenzie-di-viaggio" },
  "/professionals/conciergeries": { en: "/professionals/conciergeries", fr: "/professionnels/conciergeries", it: "/professionisti/concierge" },
  "/professionals/event-organizers": { en: "/professionals/event-organizers", fr: "/professionnels/organisateurs-evenements", it: "/professionisti/organizzatori-di-eventi" },
  "/professionals/wedding-planners": { en: "/professionals/wedding-planners", fr: "/professionnels/wedding-planners", it: "/professionisti/wedding-planner" },
  "/legal-notice": { en: "/legal-notice", fr: "/mentions-legales", it: "/note-legali" },
  "/privacy-policy": { en: "/privacy-policy", fr: "/politique-de-confidentialite", it: "/informativa-privacy" },
  "/general-terms-and-conditions-of-sale": { en: "/general-terms-and-conditions-of-sale", fr: "/cgv", it: "/condizioni-generali-di-vendita" },
  "/terms-and-conditions": { en: "/terms-and-conditions", fr: "/conditions-generales-utilisation", it: "/termini-e-condizioni" },
  "/sitemap": { en: "/sitemap", fr: "/plan-du-site", it: "/mappa-del-sito" },
};

export const routing = defineRouting({
  locales: ["en", "fr", "it"],
  defaultLocale: "en",
  localeDetection: true,
  pathnames,
});

// Address of an internal route in a language, e.g. ("/pricing", "fr") → "/tarifs",
// ("/pricing", "it") → "/prezzi".
export function localizePath(internalPath: string, locale: string): string {
  const entry = (pathnames as Record<string, string | Record<string, string>>)[internalPath];
  if (!entry) return internalPath;
  return typeof entry === "string" ? entry : entry[locale] ?? internalPath;
}
