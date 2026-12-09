// Building blocks for JSON-LD. Each page assembles the blocks it needs
// into one @graph (see the page files); blocks point at each other by @id.

import { SITE_URL, url, IDS, BUSINESS, SERVICES } from "./site";
import { COUNTRIES, VEHICLES, minimumHours } from "@/app/lib/pricing/rates";

const LANGUAGE = "en";

export const graph = (...nodes) => ({
  "@context": "https://schema.org",
  "@graph": nodes.flat().filter(Boolean),
});

// ---------- Text from translations ----------

// Plain text of a message: variables filled in, markup tags such as
// <link>…</link> removed. Used for FAQ answers, which are rich text on the page.
export const plainText = (t, key, values = {}) => {
  let text = t.raw(key);
  if (typeof text !== "string") return "";
  for (const [name, value] of Object.entries(values)) {
    text = text.replaceAll(`{${name}}`, String(value ?? ""));
  }
  return text
    .replace(/<br\s*\/?>(<\/br>)?/gi, " ")
    .replace(/<\/?[a-zA-Z][^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

// Text from Strapi without HTML tags or extra spaces.
export const cleanText = (value) =>
  typeof value === "string"
    ? value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim() || undefined
    : undefined;

// ---------- Organization and website (sitewide, rendered by the layout) ----------

const postalAddress = (office) => ({
  "@type": "PostalAddress",
  streetAddress: office.streetAddress,
  addressLocality: office.addressLocality,
  postalCode: office.postalCode,
  addressRegion: office.addressRegion,
  addressCountry: office.addressCountry,
});

const officeNode = (office) => ({
  "@type": "LocalBusiness",
  "@id": IDS[office.id],
  name: office.name,
  parentOrganization: { "@id": IDS.organization },
  url: url("/en"),
  image: url(BUSINESS.logo),
  telephone: BUSINESS.telephone,
  email: BUSINESS.email,
  priceRange: BUSINESS.priceRange,
  currenciesAccepted: BUSINESS.currenciesAccepted,
  address: postalAddress(office),
  geo: {
    "@type": "GeoCoordinates",
    latitude: office.latitude,
    longitude: office.longitude,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
});

export const organizationNodes = () => [
  {
    "@type": "Organization",
    "@id": IDS.organization,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    url: url("/en"),
    logo: {
      "@type": "ImageObject",
      "@id": IDS.logo,
      url: url(BUSINESS.logo),
      width: 120,
      height: 53,
    },
    image: { "@id": IDS.logo },
    description: BUSINESS.description,
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    sameAs: BUSINESS.sameAs,
    address: postalAddress(BUSINESS.offices[0]),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.telephone,
      email: BUSINESS.email,
      contactType: "customer service",
      availableLanguage: BUSINESS.languages,
    },
    department: BUSINESS.offices.map((o) => ({ "@id": IDS[o.id] })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Chauffeur services",
      itemListElement: Object.entries(SERVICES).map(([slug, service]) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${url(`/en/services/${slug}`)}#service`,
          name: service.name,
          url: url(`/en/services/${slug}`),
        },
      })),
    },
  },
  ...BUSINESS.offices.map(officeNode),
  {
    "@type": "WebSite",
    "@id": IDS.website,
    url: url("/en"),
    name: BUSINESS.name,
    publisher: { "@id": IDS.organization },
    inLanguage: LANGUAGE,
  },
];

// ---------- One page ----------

// type: WebPage, CollectionPage, ContactPage, AboutPage…
export const webPageNode = ({
  path,
  name,
  description,
  type = "WebPage",
  mainEntity,
  hasFaq,
  breadcrumb = true,
}) => ({
  "@type": type,
  "@id": `${url(path)}#webpage`,
  url: url(path),
  name,
  description,
  inLanguage: LANGUAGE,
  isPartOf: { "@id": IDS.website },
  about: { "@id": IDS.organization },
  ...(breadcrumb ? { breadcrumb: { "@id": `${url(path)}#breadcrumb` } } : {}),
  ...(mainEntity ? { mainEntity: { "@id": mainEntity } } : {}),
  ...(hasFaq ? { hasPart: { "@id": `${url(path)}#faq` } } : {}),
});

// items: [{ name, path }] after Home, the last one being the page itself.
export const breadcrumbNode = (path, items = []) => ({
  "@type": "BreadcrumbList",
  "@id": `${url(path)}#breadcrumb`,
  itemListElement: [{ name: "Home", path: "/en" }, ...items].map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: url(item.path),
  })),
});

// items: [{ question, answer }], the same texts as the FAQ shown on the page.
export const faqNode = (path, items) => ({
  "@type": "FAQPage",
  "@id": `${url(path)}#faq`,
  isPartOf: { "@id": `${url(path)}#webpage` },
  mainEntity: items
    .filter((item) => item.question && item.answer)
    .map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
});

// ---------- Places ----------

export const countryArea = (countries) =>
  countries.map((c) => ({ "@type": "Country", name: c.nom_pays }));

export const cityArea = (city) => ({
  "@type": "City",
  name: city.nom_ville,
  ...(city.country?.nom_pays
    ? { containedInPlace: { "@type": "Country", name: city.country.nom_pays } }
    : {}),
});

// Countries from Strapi, as the navbar lists them. Never breaks a page.
export const fetchCountries = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/countries`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
};

// ---------- Prices (from the grid of the pricing page) ----------

const findCity = (cityName) => {
  const wanted = cityName?.toLowerCase();
  for (const country of COUNTRIES) {
    const city = country.cities.find((c) => c.name.toLowerCase() === wanted);
    if (city) return { country, city };
  }
  return null;
};

const vatIncluded = (price) => ({
  "@type": "PriceSpecification",
  price,
  priceCurrency: "EUR",
  valueAddedTaxIncluded: true,
});

// Starting prices of one city, per vehicle: airport transfer and hourly rate.
// kinds: "transfer", "hourly" or both; vehicleIds: limit to some vehicles.
export const cityOffers = (
  cityName,
  { pageUrl, kinds = ["transfer", "hourly"], vehicleIds } = {},
) => {
  const found = findCity(cityName);
  if (!found) return [];
  const { city } = found;

  return VEHICLES.flatMap((vehicle, i) => {
    const price = city.prices[i];
    if (!price) return [];
    if (vehicleIds && !vehicleIds.includes(vehicle.id)) return [];
    return [
      {
        "@type": "Offer",
        name: `${vehicle.name} airport transfer in ${city.name} (${city.route})`,
        price: price[0],
        priceCurrency: "EUR",
        priceSpecification: vatIncluded(price[0]),
        availability: "https://schema.org/InStock",
        ...(pageUrl ? { url: pageUrl } : {}),
        kind: "transfer",
      },
      {
        "@type": "Offer",
        name: `${vehicle.name} chauffeur by the hour in ${city.name}`,
        price: price[1],
        priceCurrency: "EUR",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: price[1],
          priceCurrency: "EUR",
          valueAddedTaxIncluded: true,
          unitCode: "HUR",
          unitText: "hour",
          eligibleQuantity: {
            "@type": "QuantitativeValue",
            minValue: minimumHours(city, vehicle),
            unitCode: "HUR",
          },
        },
        availability: "https://schema.org/InStock",
        ...(pageUrl ? { url: pageUrl } : {}),
        kind: "hourly",
      },
    ]
      .filter((offer) => kinds.includes(offer.kind))
      .map(({ kind, ...offer }) => offer);
  });
};

export const hasPrices = (cityName) => Boolean(findCity(cityName));

// Lowest and highest "from" price across all cities, for one kind of price
// (0: airport transfer, 1: hourly rate).
export const priceRange = (column, { vehicleIds, countryName } = {}) => {
  const indexes = VEHICLES.map((v, i) => i).filter(
    (i) => !vehicleIds || vehicleIds.includes(VEHICLES[i].id),
  );
  const values = COUNTRIES.filter(
    (country) =>
      !countryName || country.name.toLowerCase() === countryName.toLowerCase(),
  ).flatMap((country) =>
    country.cities.flatMap((city) =>
      indexes.map((i) => city.prices[i]).filter(Boolean).map((p) => p[column]),
    ),
  );
  if (!values.length) return null;
  return { low: Math.min(...values), high: Math.max(...values) };
};

export const aggregateOffer = (column, { unit, vehicleIds, countryName } = {}) => {
  const range = priceRange(column, { vehicleIds, countryName });
  if (!range) return null;
  const { low, high } = range;
  return {
    "@type": "AggregateOffer",
    lowPrice: low,
    highPrice: high,
    priceCurrency: "EUR",
    ...(unit === "hour"
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: low,
            maxPrice: high,
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
            unitCode: "HUR",
          },
        }
      : {
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: low,
            maxPrice: high,
            priceCurrency: "EUR",
            valueAddedTaxIncluded: true,
          },
        }),
    url: url("/en/pricing"),
  };
};

// ---------- Services ----------

export const serviceNode = ({
  path,
  slug,
  name,
  description,
  areaServed,
  offers,
  audience,
  id,
}) => ({
  "@type": "Service",
  "@id": id ?? `${url(path)}#service`,
  name: name ?? SERVICES[slug]?.name,
  serviceType: SERVICES[slug]?.serviceType ?? name,
  description,
  url: url(path),
  provider: { "@id": IDS.organization },
  ...(areaServed ? { areaServed } : {}),
  ...(audience ? { audience } : {}),
  ...((Array.isArray(offers) ? offers.filter(Boolean).length : offers)
    ? { offers: Array.isArray(offers) ? offers.filter(Boolean) : offers }
    : {}),
});

export { SITE_URL, url, IDS, SERVICES };
