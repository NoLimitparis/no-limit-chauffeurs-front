// Business facts used by every page's structured data (JSON-LD).
// Keep them identical to what the site shows (footer, contact page).

export const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://www.nolimitchauffeur.com"
).replace(/\/$/, "");

export const url = (path = "") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`.replace(/\/$/, "");

export const IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  paris: `${SITE_URL}/#paris-office`,
  riviera: `${SITE_URL}/#riviera-office`,
  logo: `${SITE_URL}/#logo`,
};

export const BUSINESS = {
  name: "No Limit Chauffeur",
  alternateName: "No Limit Chauffeurs",
  description:
    "Luxury private chauffeur service across Europe: airport transfers, hourly chauffeur service, private chauffeur, limousine service, wedding chauffeur and armored vehicles with professional drivers and premium vehicles.",
  telephone: "+33668365418",
  email: "contact@nls.cab",
  logo: "/logo.svg",
  priceRange: "€€€",
  currenciesAccepted: "EUR",
  languages: ["English", "French", "Spanish", "Italian", "Arabic"],
  sameAs: ["https://www.instagram.com/nolimitchauffeur/"],
  offices: [
    {
      id: "paris",
      name: "No Limit Chauffeur – Paris",
      streetAddress: "5 Rue Guy de Maupassant",
      addressLocality: "Paris",
      postalCode: "75016",
      addressRegion: "Île-de-France",
      addressCountry: "FR",
      latitude: 48.8627032,
      longitude: 2.2732923,
    },
    {
      id: "riviera",
      name: "No Limit Chauffeur – French Riviera",
      streetAddress: "33 Boulevard du Général Leclerc",
      addressLocality: "Beausoleil",
      postalCode: "06240",
      addressRegion: "Provence-Alpes-Côte d'Azur",
      addressCountry: "FR",
      latitude: 43.7454296,
      longitude: 7.4283337,
    },
  ],
};

// The six services, with their page paths.
export const SERVICES = {
  "airport-transfer": {
    name: "Airport Transfer",
    serviceType: "Airport transfer",
  },
  "hourly-chauffeur": {
    name: "Hourly Chauffeur Service",
    serviceType: "Chauffeur service by the hour",
  },
  "private-chauffeur": {
    name: "Private Chauffeur",
    serviceType: "Private chauffeur",
  },
  "luxury-vtc": {
    name: "Limousine Service",
    serviceType: "Limousine service",
  },
  "wedding-chauffeur": {
    name: "Wedding Chauffeur",
    serviceType: "Wedding car with chauffeur",
  },
  "armored-vehicles": {
    name: "Armored Vehicles with Chauffeur",
    serviceType: "Armored car with security-trained chauffeur",
  },
};
