import { defineRouting } from "next-intl/routing";

// French, Italian, Spanish, Portuguese, German and Dutch addresses: each page has words of its language in its URL
// (French SEO report of 17/12/2026; Italian keywords researched 19/12/2026; Spanish SEO report, 20/12/2026;
// Brazilian Portuguese SEO report, 20/12/2026; German SEO report, 19/12/2026; Dutch SEO report, 19/12/2026).
// Key = internal route (folder under src/app/[locale]), value per language. Only routes without parameters are listed: pages built from Strapi
// ([country], [city], fleet/[slug]) keep their slugs in every language.
// A page missing here keeps its English address in every language.
export const pathnames = {
  "/pricing": { en: "/pricing", fr: "/tarifs", it: "/prezzi" , es: "/precios" , pt: "/precos" , de: "/preise", nl: "/prijzen" },
  "/contact": { en: "/contact", fr: "/contact", it: "/contatti" , es: "/contacto" , pt: "/contato" , de: "/kontakt", nl: "/contact" },
  "/services/airport-transfer": { en: "/services/airport-transfer", fr: "/transfert-aeroport", it: "/transfer-aeroporto" , es: "/traslado-aeropuerto" , pt: "/transfer-aeroporto" , de: "/flughafentransfer", nl: "/luchthaventransfer" },
  "/services/private-chauffeur": { en: "/services/private-chauffeur", fr: "/chauffeur-prive-paris", it: "/autista-privato" , es: "/chofer-privado" , pt: "/motorista-particular-paris" , de: "/chauffeur-paris", nl: "/chauffeur-parijs" },
  "/services/luxury-vtc": { en: "/services/luxury-vtc", fr: "/vtc-de-luxe", it: "/ncc-di-lusso" , es: "/vtc-de-lujo" , pt: "/carro-de-luxo-com-motorista" , de: "/limousinenservice", nl: "/luxe-chauffeursdienst" },
  "/services/hourly-chauffeur": { en: "/services/hourly-chauffeur", fr: "/mise-a-disposition", it: "/autista-a-disposizione" , es: "/chofer-por-horas" , pt: "/motorista-a-disposicao" , de: "/chauffeur-stundenweise", nl: "/chauffeur-per-uur" },
  "/services/wedding-chauffeur": { en: "/services/wedding-chauffeur", fr: "/voiture-mariage-avec-chauffeur", it: "/auto-matrimonio-con-autista" , es: "/coche-boda-con-chofer" , pt: "/carro-para-casamento" , de: "/hochzeitsauto-mit-chauffeur", nl: "/trouwauto-met-chauffeur" },
  "/airports/charles-de-gaulle": { en: "/airports/charles-de-gaulle", fr: "/aeroports/roissy-charles-de-gaulle", it: "/aeroporti/parigi-charles-de-gaulle" , es: "/aeropuertos/paris-charles-de-gaulle" , pt: "/aeroportos/paris-charles-de-gaulle" , de: "/flughaefen/paris-charles-de-gaulle", nl: "/luchthavens/parijs-charles-de-gaulle" },
  "/airports/orly": { en: "/airports/orly", fr: "/aeroports/orly", it: "/aeroporti/parigi-orly" , es: "/aeropuertos/paris-orly" , pt: "/aeroportos/paris-orly" , de: "/flughaefen/paris-orly", nl: "/luchthavens/parijs-orly" },
  "/airports/le-bourget": { en: "/airports/le-bourget", fr: "/aeroports/le-bourget", it: "/aeroporti/parigi-le-bourget" , es: "/aeropuertos/paris-le-bourget" , pt: "/aeroportos/paris-le-bourget" , de: "/flughaefen/le-bourget", nl: "/luchthavens/le-bourget" },
  "/airports/heathrow": { en: "/airports/heathrow", fr: "/aeroports/londres-heathrow", it: "/aeroporti/londra-heathrow" , es: "/aeropuertos/londres-heathrow" , pt: "/aeroportos/londres-heathrow" , de: "/flughaefen/london-heathrow", nl: "/luchthavens/londen-heathrow" },
  "/airports/gatwick": { en: "/airports/gatwick", fr: "/aeroports/londres-gatwick", it: "/aeroporti/londra-gatwick" , es: "/aeropuertos/londres-gatwick" , pt: "/aeroportos/londres-gatwick" , de: "/flughaefen/london-gatwick", nl: "/luchthavens/londen-gatwick" },
  "/airports/luton": { en: "/airports/luton", fr: "/aeroports/londres-luton", it: "/aeroporti/londra-luton" , es: "/aeropuertos/londres-luton" , pt: "/aeroportos/londres-luton" , de: "/flughaefen/london-luton", nl: "/luchthavens/londen-luton" },
  "/airports/london-city": { en: "/airports/london-city", fr: "/aeroports/london-city", it: "/aeroporti/london-city" , es: "/aeropuertos/london-city" , pt: "/aeroportos/london-city" , de: "/flughaefen/london-city", nl: "/luchthavens/london-city" },
  "/airports/london-stansted": { en: "/airports/london-stansted", fr: "/aeroports/londres-stansted", it: "/aeroporti/londra-stansted" , es: "/aeropuertos/londres-stansted" , pt: "/aeroportos/londres-stansted" , de: "/flughaefen/london-stansted", nl: "/luchthavens/londen-stansted" },
  "/airports/fiumicino": { en: "/airports/fiumicino", fr: "/aeroports/rome-fiumicino", it: "/aeroporti/roma-fiumicino" , es: "/aeropuertos/roma-fiumicino" , pt: "/aeroportos/roma-fiumicino" , de: "/flughaefen/rom-fiumicino", nl: "/luchthavens/rome-fiumicino" },
  "/airports/ciampino": { en: "/airports/ciampino", fr: "/aeroports/rome-ciampino", it: "/aeroporti/roma-ciampino" , es: "/aeropuertos/roma-ciampino" , pt: "/aeroportos/roma-ciampino" , de: "/flughaefen/rom-ciampino", nl: "/luchthavens/rome-ciampino" },
  "/airports/malpensa": { en: "/airports/malpensa", fr: "/aeroports/milan-malpensa", it: "/aeroporti/milano-malpensa" , es: "/aeropuertos/milan-malpensa" , pt: "/aeroportos/milao-malpensa" , de: "/flughaefen/mailand-malpensa", nl: "/luchthavens/milaan-malpensa" },
  "/airports/linate": { en: "/airports/linate", fr: "/aeroports/milan-linate", it: "/aeroporti/milano-linate" , es: "/aeropuertos/milan-linate" , pt: "/aeroportos/milao-linate" , de: "/flughaefen/mailand-linate", nl: "/luchthavens/milaan-linate" },
  "/airports/bergamo": { en: "/airports/bergamo", fr: "/aeroports/bergame", it: "/aeroporti/bergamo-orio-al-serio" , es: "/aeropuertos/bergamo" , pt: "/aeroportos/bergamo" , de: "/flughaefen/bergamo", nl: "/luchthavens/bergamo" },
  "/airports/el-prat": { en: "/airports/el-prat", fr: "/aeroports/barcelone-el-prat", it: "/aeroporti/barcellona-el-prat" , es: "/aeropuertos/barcelona-el-prat" , pt: "/aeroportos/barcelona-el-prat" , de: "/flughaefen/barcelona-el-prat", nl: "/luchthavens/barcelona-el-prat" },
  "/airports/sabadell": { en: "/airports/sabadell", fr: "/aeroports/sabadell", it: "/aeroporti/sabadell" , es: "/aeropuertos/sabadell" , pt: "/aeroportos/sabadell" , de: "/flughaefen/sabadell", nl: "/luchthavens/sabadell" },
  "/dday": { en: "/dday", fr: "/excursions", it: "/tour-sbarco-normandia" , es: "/tour-desembarco-normandia" , pt: "/passeios/dia-d" , de: "/ausfluege/d-day", nl: "/excursies/d-day" },
  "/dday/normandy-dday-tours": { en: "/dday/normandy-dday-tours", fr: "/excursions/plages-du-debarquement", it: "/tour-sbarco-normandia/spiagge-dello-sbarco" , es: "/tour-desembarco-normandia/playas-del-desembarco" , pt: "/passeios/praias-do-desembarque-normandia" , de: "/ausfluege/landungsstraende-normandie", nl: "/excursies/landingsstranden-normandie" },
  "/dday/normandy-tours-from-paris": { en: "/dday/normandy-tours-from-paris", fr: "/excursions/debarquement-normandie", it: "/tour-sbarco-normandia/normandia-da-parigi" , es: "/tour-desembarco-normandia/normandia-desde-paris" , pt: "/passeios/normandia-saindo-de-paris" , de: "/ausfluege/normandie-ab-paris", nl: "/excursies/normandie-vanuit-parijs" },
  "/dday/private-normandy-tours": { en: "/dday/private-normandy-tours", fr: "/excursions/normandie-circuit-prive", it: "/tour-sbarco-normandia/tour-privato-normandia" , es: "/tour-desembarco-normandia/tour-privado-normandia" , pt: "/passeios/passeio-privativo-normandia" , de: "/ausfluege/privattour-normandie", nl: "/excursies/privetour-normandie" },
  "/dday/omaha-beach": { en: "/dday/omaha-beach", fr: "/excursions/omaha-beach", it: "/tour-sbarco-normandia/omaha-beach" , es: "/tour-desembarco-normandia/omaha-beach" , pt: "/passeios/omaha-beach" , de: "/ausfluege/omaha-beach", nl: "/excursies/omaha-beach" },
  "/dday/utah-beach": { en: "/dday/utah-beach", fr: "/excursions/utah-beach", it: "/tour-sbarco-normandia/utah-beach" , es: "/tour-desembarco-normandia/utah-beach" , pt: "/passeios/utah-beach" , de: "/ausfluege/utah-beach", nl: "/excursies/utah-beach" },
  "/dday/gold-beach": { en: "/dday/gold-beach", fr: "/excursions/gold-beach", it: "/tour-sbarco-normandia/gold-beach" , es: "/tour-desembarco-normandia/gold-beach" , pt: "/passeios/gold-beach" , de: "/ausfluege/gold-beach", nl: "/excursies/gold-beach" },
  "/dday/american-cemetery-normandy": { en: "/dday/american-cemetery-normandy", fr: "/excursions/cimetiere-americain-normandie", it: "/tour-sbarco-normandia/cimitero-americano-normandia" , es: "/tour-desembarco-normandia/cementerio-americano-normandia" , pt: "/passeios/cemiterio-americano-normandia" , de: "/ausfluege/amerikanischer-friedhof-normandie", nl: "/excursies/amerikaanse-begraafplaats-normandie" },
  "/wine-tours/champagne": { en: "/wine-tours/champagne", fr: "/oenotourisme/champagne", it: "/tour-del-vino/champagne" , es: "/rutas-del-vino/champagne" , pt: "/passeios/champagne" , de: "/weintouren/champagne", nl: "/wijntours/champagne" },
  "/wine-tours/bordeaux": { en: "/wine-tours/bordeaux", fr: "/oenotourisme/bordeaux", it: "/tour-del-vino/bordeaux" , es: "/rutas-del-vino/burdeos" , pt: "/passeios/vinhos-bordeaux" , de: "/weintouren/bordeaux", nl: "/wijntours/bordeaux" },
  "/wine-tours/burgundy": { en: "/wine-tours/burgundy", fr: "/oenotourisme/bourgogne", it: "/tour-del-vino/borgogna" , es: "/rutas-del-vino/borgona" , pt: "/passeios/vinhos-borgonha" , de: "/weintouren/burgund", nl: "/wijntours/bourgondie" },
  "/wine-tours/provence": { en: "/wine-tours/provence", fr: "/oenotourisme/provence", it: "/tour-del-vino/provenza" , es: "/rutas-del-vino/provenza" , pt: "/passeios/vinhos-provence" , de: "/weintouren/provence", nl: "/wijntours/provence" },
  "/wine-tours/loire-valley": { en: "/wine-tours/loire-valley", fr: "/oenotourisme/vallee-de-la-loire", it: "/tour-del-vino/valle-della-loira" , es: "/rutas-del-vino/valle-del-loira" , pt: "/passeios/vinhos-vale-do-loire" , de: "/weintouren/loiretal", nl: "/wijntours/loirevallei" },
  "/wine-tours/alsace": { en: "/wine-tours/alsace", fr: "/oenotourisme/alsace", it: "/tour-del-vino/alsazia" , es: "/rutas-del-vino/alsacia" , pt: "/passeios/vinhos-alsacia" , de: "/weintouren/elsass", nl: "/wijntours/elzas" },
  "/wine-tours/rhone-valley": { en: "/wine-tours/rhone-valley", fr: "/oenotourisme/vallee-du-rhone", it: "/tour-del-vino/valle-del-rodano" , es: "/rutas-del-vino/valle-del-rodano" , pt: "/passeios/vinhos-vale-do-rodano" , de: "/weintouren/rhonetal", nl: "/wijntours/rhonevallei" },
  "/wine-tours/beaujolais": { en: "/wine-tours/beaujolais", fr: "/oenotourisme/beaujolais", it: "/tour-del-vino/beaujolais" , es: "/rutas-del-vino/beaujolais" , pt: "/passeios/vinhos-beaujolais" , de: "/weintouren/beaujolais", nl: "/wijntours/beaujolais" },
  "/wine-tours/languedoc": { en: "/wine-tours/languedoc", fr: "/oenotourisme/languedoc", it: "/tour-del-vino/linguadoca" , es: "/rutas-del-vino/languedoc" , pt: "/passeios/vinhos-languedoc" , de: "/weintouren/languedoc", nl: "/wijntours/languedoc" },
  "/wine-tours/normandy": { en: "/wine-tours/normandy", fr: "/oenotourisme/normandie", it: "/tour-del-vino/normandia" , es: "/rutas-del-vino/normandia" , pt: "/passeios/sidra-e-calvados-normandia" , de: "/weintouren/normandie", nl: "/wijntours/normandie" },
  "/tours-in-france": { en: "/tours-in-france", fr: "/circuits-en-france", it: "/tour-in-francia" , es: "/tours-en-francia" , pt: "/passeios-na-franca" , de: "/touren-in-frankreich", nl: "/tours-in-frankrijk" },
  "/professionals/travel-agencies": { en: "/professionals/travel-agencies", fr: "/professionnels/agences-de-voyage", it: "/professionisti/agenzie-di-viaggio" , es: "/profesionales/agencias-de-viajes" , pt: "/parceiros/agencias-de-viagem" , de: "/partner/reisebueros", nl: "/partners/reisbureaus" },
  "/professionals/conciergeries": { en: "/professionals/conciergeries", fr: "/professionnels/conciergeries", it: "/professionisti/concierge" , es: "/profesionales/conserjerias" , pt: "/parceiros/concierges" , de: "/partner/concierge", nl: "/partners/concierge" },
  "/professionals/event-organizers": { en: "/professionals/event-organizers", fr: "/professionnels/organisateurs-evenements", it: "/professionisti/organizzatori-di-eventi" , es: "/profesionales/organizadores-de-eventos" , pt: "/parceiros/eventos" , de: "/partner/events", nl: "/partners/events" },
  "/professionals/wedding-planners": { en: "/professionals/wedding-planners", fr: "/professionnels/wedding-planners", it: "/professionisti/wedding-planner" , es: "/profesionales/wedding-planners" , pt: "/parceiros/cerimonialistas" , de: "/partner/hochzeitsplaner", nl: "/partners/weddingplanners" },
  "/legal-notice": { en: "/legal-notice", fr: "/mentions-legales", it: "/note-legali" , es: "/aviso-legal" , pt: "/aviso-legal" , de: "/impressum", nl: "/juridische-informatie" },
  "/privacy-policy": { en: "/privacy-policy", fr: "/politique-de-confidentialite", it: "/informativa-privacy" , es: "/politica-de-privacidad" , pt: "/privacidade" , de: "/datenschutz", nl: "/privacybeleid" },
  "/general-terms-and-conditions-of-sale": { en: "/general-terms-and-conditions-of-sale", fr: "/cgv", it: "/condizioni-generali-di-vendita" , es: "/condiciones-generales-de-venta" , pt: "/condicoes-gerais-de-venda" , de: "/agb", nl: "/algemene-voorwaarden" },
  "/terms-and-conditions": { en: "/terms-and-conditions", fr: "/conditions-generales-utilisation", it: "/termini-e-condizioni" , es: "/terminos-y-condiciones" , pt: "/termos-e-condicoes" , de: "/nutzungsbedingungen", nl: "/gebruiksvoorwaarden" },
  "/sitemap": { en: "/sitemap", fr: "/plan-du-site", it: "/mappa-del-sito" , es: "/mapa-del-sitio" , pt: "/mapa-do-site" , de: "/seitenuebersicht", nl: "/sitemap-overzicht" },
};

export const routing = defineRouting({
  locales: ["en", "fr", "it", "es", "pt", "de", "nl"],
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
