import { defineRouting } from "next-intl/routing";

// French, Italian, Spanish and Portuguese addresses: each page has words of its language in its URL
// (French SEO report of 17/12/2026; Italian keywords researched 19/12/2026; Spanish SEO report, 20/12/2026;
// Brazilian Portuguese SEO report, 20/12/2026).
// Key = internal route (folder under src/app/[locale]), value per language. Only routes without parameters are listed: pages built from Strapi
// ([country], [city], fleet/[slug]) keep their slugs in every language.
// A page missing here keeps its English address in every language.
export const pathnames = {
  "/pricing": { en: "/pricing", fr: "/tarifs", it: "/prezzi" , es: "/precios" , pt: "/precos" },
  "/contact": { en: "/contact", fr: "/contact", it: "/contatti" , es: "/contacto" , pt: "/contato" },
  "/services/airport-transfer": { en: "/services/airport-transfer", fr: "/transfert-aeroport", it: "/transfer-aeroporto" , es: "/traslado-aeropuerto" , pt: "/transfer-aeroporto" },
  "/services/private-chauffeur": { en: "/services/private-chauffeur", fr: "/chauffeur-prive-paris", it: "/autista-privato" , es: "/chofer-privado" , pt: "/motorista-particular-paris" },
  "/services/luxury-vtc": { en: "/services/luxury-vtc", fr: "/vtc-de-luxe", it: "/ncc-di-lusso" , es: "/vtc-de-lujo" , pt: "/carro-de-luxo-com-motorista" },
  "/services/hourly-chauffeur": { en: "/services/hourly-chauffeur", fr: "/mise-a-disposition", it: "/autista-a-disposizione" , es: "/chofer-por-horas" , pt: "/motorista-a-disposicao" },
  "/services/wedding-chauffeur": { en: "/services/wedding-chauffeur", fr: "/voiture-mariage-avec-chauffeur", it: "/auto-matrimonio-con-autista" , es: "/coche-boda-con-chofer" , pt: "/carro-para-casamento" },
  "/airports/charles-de-gaulle": { en: "/airports/charles-de-gaulle", fr: "/aeroports/roissy-charles-de-gaulle", it: "/aeroporti/parigi-charles-de-gaulle" , es: "/aeropuertos/paris-charles-de-gaulle" , pt: "/aeroportos/paris-charles-de-gaulle" },
  "/airports/orly": { en: "/airports/orly", fr: "/aeroports/orly", it: "/aeroporti/parigi-orly" , es: "/aeropuertos/paris-orly" , pt: "/aeroportos/paris-orly" },
  "/airports/le-bourget": { en: "/airports/le-bourget", fr: "/aeroports/le-bourget", it: "/aeroporti/parigi-le-bourget" , es: "/aeropuertos/paris-le-bourget" , pt: "/aeroportos/paris-le-bourget" },
  "/airports/heathrow": { en: "/airports/heathrow", fr: "/aeroports/londres-heathrow", it: "/aeroporti/londra-heathrow" , es: "/aeropuertos/londres-heathrow" , pt: "/aeroportos/londres-heathrow" },
  "/airports/gatwick": { en: "/airports/gatwick", fr: "/aeroports/londres-gatwick", it: "/aeroporti/londra-gatwick" , es: "/aeropuertos/londres-gatwick" , pt: "/aeroportos/londres-gatwick" },
  "/airports/luton": { en: "/airports/luton", fr: "/aeroports/londres-luton", it: "/aeroporti/londra-luton" , es: "/aeropuertos/londres-luton" , pt: "/aeroportos/londres-luton" },
  "/airports/london-city": { en: "/airports/london-city", fr: "/aeroports/london-city", it: "/aeroporti/london-city" , es: "/aeropuertos/london-city" , pt: "/aeroportos/london-city" },
  "/airports/london-stansted": { en: "/airports/london-stansted", fr: "/aeroports/londres-stansted", it: "/aeroporti/londra-stansted" , es: "/aeropuertos/londres-stansted" , pt: "/aeroportos/londres-stansted" },
  "/airports/fiumicino": { en: "/airports/fiumicino", fr: "/aeroports/rome-fiumicino", it: "/aeroporti/roma-fiumicino" , es: "/aeropuertos/roma-fiumicino" , pt: "/aeroportos/roma-fiumicino" },
  "/airports/ciampino": { en: "/airports/ciampino", fr: "/aeroports/rome-ciampino", it: "/aeroporti/roma-ciampino" , es: "/aeropuertos/roma-ciampino" , pt: "/aeroportos/roma-ciampino" },
  "/airports/malpensa": { en: "/airports/malpensa", fr: "/aeroports/milan-malpensa", it: "/aeroporti/milano-malpensa" , es: "/aeropuertos/milan-malpensa" , pt: "/aeroportos/milao-malpensa" },
  "/airports/linate": { en: "/airports/linate", fr: "/aeroports/milan-linate", it: "/aeroporti/milano-linate" , es: "/aeropuertos/milan-linate" , pt: "/aeroportos/milao-linate" },
  "/airports/bergamo": { en: "/airports/bergamo", fr: "/aeroports/bergame", it: "/aeroporti/bergamo-orio-al-serio" , es: "/aeropuertos/bergamo" , pt: "/aeroportos/bergamo" },
  "/airports/el-prat": { en: "/airports/el-prat", fr: "/aeroports/barcelone-el-prat", it: "/aeroporti/barcellona-el-prat" , es: "/aeropuertos/barcelona-el-prat" , pt: "/aeroportos/barcelona-el-prat" },
  "/airports/sabadell": { en: "/airports/sabadell", fr: "/aeroports/sabadell", it: "/aeroporti/sabadell" , es: "/aeropuertos/sabadell" , pt: "/aeroportos/sabadell" },
  "/dday": { en: "/dday", fr: "/excursions", it: "/tour-sbarco-normandia" , es: "/tour-desembarco-normandia" , pt: "/passeios/dia-d" },
  "/dday/normandy-dday-tours": { en: "/dday/normandy-dday-tours", fr: "/excursions/plages-du-debarquement", it: "/tour-sbarco-normandia/spiagge-dello-sbarco" , es: "/tour-desembarco-normandia/playas-del-desembarco" , pt: "/passeios/praias-do-desembarque-normandia" },
  "/dday/normandy-tours-from-paris": { en: "/dday/normandy-tours-from-paris", fr: "/excursions/debarquement-normandie", it: "/tour-sbarco-normandia/normandia-da-parigi" , es: "/tour-desembarco-normandia/normandia-desde-paris" , pt: "/passeios/normandia-saindo-de-paris" },
  "/dday/private-normandy-tours": { en: "/dday/private-normandy-tours", fr: "/excursions/normandie-circuit-prive", it: "/tour-sbarco-normandia/tour-privato-normandia" , es: "/tour-desembarco-normandia/tour-privado-normandia" , pt: "/passeios/passeio-privativo-normandia" },
  "/dday/omaha-beach": { en: "/dday/omaha-beach", fr: "/excursions/omaha-beach", it: "/tour-sbarco-normandia/omaha-beach" , es: "/tour-desembarco-normandia/omaha-beach" , pt: "/passeios/omaha-beach" },
  "/dday/utah-beach": { en: "/dday/utah-beach", fr: "/excursions/utah-beach", it: "/tour-sbarco-normandia/utah-beach" , es: "/tour-desembarco-normandia/utah-beach" , pt: "/passeios/utah-beach" },
  "/dday/gold-beach": { en: "/dday/gold-beach", fr: "/excursions/gold-beach", it: "/tour-sbarco-normandia/gold-beach" , es: "/tour-desembarco-normandia/gold-beach" , pt: "/passeios/gold-beach" },
  "/dday/american-cemetery-normandy": { en: "/dday/american-cemetery-normandy", fr: "/excursions/cimetiere-americain-normandie", it: "/tour-sbarco-normandia/cimitero-americano-normandia" , es: "/tour-desembarco-normandia/cementerio-americano-normandia" , pt: "/passeios/cemiterio-americano-normandia" },
  "/wine-tours/champagne": { en: "/wine-tours/champagne", fr: "/oenotourisme/champagne", it: "/tour-del-vino/champagne" , es: "/rutas-del-vino/champagne" , pt: "/passeios/champagne" },
  "/wine-tours/bordeaux": { en: "/wine-tours/bordeaux", fr: "/oenotourisme/bordeaux", it: "/tour-del-vino/bordeaux" , es: "/rutas-del-vino/burdeos" , pt: "/passeios/vinhos-bordeaux" },
  "/wine-tours/burgundy": { en: "/wine-tours/burgundy", fr: "/oenotourisme/bourgogne", it: "/tour-del-vino/borgogna" , es: "/rutas-del-vino/borgona" , pt: "/passeios/vinhos-borgonha" },
  "/wine-tours/provence": { en: "/wine-tours/provence", fr: "/oenotourisme/provence", it: "/tour-del-vino/provenza" , es: "/rutas-del-vino/provenza" , pt: "/passeios/vinhos-provence" },
  "/wine-tours/loire-valley": { en: "/wine-tours/loire-valley", fr: "/oenotourisme/vallee-de-la-loire", it: "/tour-del-vino/valle-della-loira" , es: "/rutas-del-vino/valle-del-loira" , pt: "/passeios/vinhos-vale-do-loire" },
  "/wine-tours/alsace": { en: "/wine-tours/alsace", fr: "/oenotourisme/alsace", it: "/tour-del-vino/alsazia" , es: "/rutas-del-vino/alsacia" , pt: "/passeios/vinhos-alsacia" },
  "/wine-tours/rhone-valley": { en: "/wine-tours/rhone-valley", fr: "/oenotourisme/vallee-du-rhone", it: "/tour-del-vino/valle-del-rodano" , es: "/rutas-del-vino/valle-del-rodano" , pt: "/passeios/vinhos-vale-do-rodano" },
  "/wine-tours/beaujolais": { en: "/wine-tours/beaujolais", fr: "/oenotourisme/beaujolais", it: "/tour-del-vino/beaujolais" , es: "/rutas-del-vino/beaujolais" , pt: "/passeios/vinhos-beaujolais" },
  "/wine-tours/languedoc": { en: "/wine-tours/languedoc", fr: "/oenotourisme/languedoc", it: "/tour-del-vino/linguadoca" , es: "/rutas-del-vino/languedoc" , pt: "/passeios/vinhos-languedoc" },
  "/wine-tours/normandy": { en: "/wine-tours/normandy", fr: "/oenotourisme/normandie", it: "/tour-del-vino/normandia" , es: "/rutas-del-vino/normandia" , pt: "/passeios/sidra-e-calvados-normandia" },
  "/tours-in-france": { en: "/tours-in-france", fr: "/circuits-en-france", it: "/tour-in-francia" , es: "/tours-en-francia" , pt: "/passeios-na-franca" },
  "/professionals/travel-agencies": { en: "/professionals/travel-agencies", fr: "/professionnels/agences-de-voyage", it: "/professionisti/agenzie-di-viaggio" , es: "/profesionales/agencias-de-viajes" , pt: "/parceiros/agencias-de-viagem" },
  "/professionals/conciergeries": { en: "/professionals/conciergeries", fr: "/professionnels/conciergeries", it: "/professionisti/concierge" , es: "/profesionales/conserjerias" , pt: "/parceiros/concierges" },
  "/professionals/event-organizers": { en: "/professionals/event-organizers", fr: "/professionnels/organisateurs-evenements", it: "/professionisti/organizzatori-di-eventi" , es: "/profesionales/organizadores-de-eventos" , pt: "/parceiros/eventos" },
  "/professionals/wedding-planners": { en: "/professionals/wedding-planners", fr: "/professionnels/wedding-planners", it: "/professionisti/wedding-planner" , es: "/profesionales/wedding-planners" , pt: "/parceiros/cerimonialistas" },
  "/legal-notice": { en: "/legal-notice", fr: "/mentions-legales", it: "/note-legali" , es: "/aviso-legal" , pt: "/aviso-legal" },
  "/privacy-policy": { en: "/privacy-policy", fr: "/politique-de-confidentialite", it: "/informativa-privacy" , es: "/politica-de-privacidad" , pt: "/privacidade" },
  "/general-terms-and-conditions-of-sale": { en: "/general-terms-and-conditions-of-sale", fr: "/cgv", it: "/condizioni-generali-di-vendita" , es: "/condiciones-generales-de-venta" , pt: "/condicoes-gerais-de-venda" },
  "/terms-and-conditions": { en: "/terms-and-conditions", fr: "/conditions-generales-utilisation", it: "/termini-e-condizioni" , es: "/terminos-y-condiciones" , pt: "/termos-e-condicoes" },
  "/sitemap": { en: "/sitemap", fr: "/plan-du-site", it: "/mappa-del-sito" , es: "/mapa-del-sitio" , pt: "/mapa-do-site" },
};

export const routing = defineRouting({
  locales: ["en", "fr", "it", "es", "pt"],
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
