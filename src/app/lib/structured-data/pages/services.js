// JSON-LD of the five service pages, nationwide (/en/services/…)
// and per city (/en/{country}/{city}/services/…).
// One function per page: each sets its own name, description, prices and FAQ.
import { seoValues } from "@/app/lib/pricing/seo";
import { getTranslations, getLocale } from "next-intl/server";
import {
  graph,
  webPageNode,
  breadcrumbNode,
  serviceNode,
  faqNode,
  plainText,
  aggregateOffer,
  cityOffers,
  cityArea,
  countryArea,
  fetchCountries,
  url,
  SERVICES,
} from "../builders";

const PREMIUM = ["s-class", "range-rover", "maybach"];

// Translation namespace, FAQ shape and prices of each service.
const CONFIG = {
  "airport-transfer": {
    namespace: "Services.Airport-transfer",
    faq: null,
    offers: (city) =>
      city
        ? cityOffers(city, { kinds: ["transfer"], pageUrl: url("/en/pricing") })
        : [aggregateOffer(0)],
  },
  "hourly-chauffeur": {
    namespace: "Services.Hourly_Chauffeur",
    faq: { count: 3, cityKeys: false },
    offers: (city) =>
      city
        ? cityOffers(city, { kinds: ["hourly"], pageUrl: url("/en/pricing") })
        : [aggregateOffer(1, { unit: "hour" })],
  },
  "private-chauffeur": {
    namespace: "Services.Private-chauffeur",
    faq: null,
    offers: (city) =>
      city
        ? cityOffers(city, { pageUrl: url("/en/pricing") })
        : [aggregateOffer(0), aggregateOffer(1, { unit: "hour" })],
  },
  "luxury-vtc": {
    namespace: "Services.LuxuryVtc",
    faq: { count: 4, cityKeys: [1, 2, 3, 4] },
    offers: (city) =>
      city
        ? cityOffers(city, { vehicleIds: PREMIUM, pageUrl: url("/en/pricing") })
        : [
            aggregateOffer(0, { vehicleIds: PREMIUM }),
            aggregateOffer(1, { unit: "hour", vehicleIds: PREMIUM }),
          ],
  },
  "wedding-chauffeur": {
    namespace: "Services.Wedding-chauffeur",
    faq: { count: 4, cityKeys: [1, 2, 3] },
    // Weddings are quoted: no price in the structured data.
    offers: () => [],
  },
};

// Values the city texts use, as the copywriting files fill them in.
const cityValues = (city) => ({
  cityName: city.nom_ville,
  city: city.nom_ville,
  cityAdjective: city.adjectif_ville,
  localEvent: city.evenement_local,
  iconicPlace: city.lieu_emblematique,
  citySlogan: city.slogan_ville,
  cityAmbiance: city.ambiance_ville,
  country: city.country?.nom_pays,
});

const faqItems = (t, faq, city) => {
  if (!faq) return [];
  return Array.from({ length: faq.count }, (_, i) => {
    const n = i + 1;
    const useCity = city && Array.isArray(faq.cityKeys) && faq.cityKeys.includes(n);
    const suffix = useCity ? "_city" : "";
    const values = city ? cityValues(city) : {};
    return {
      question: plainText(t, `Faq.Question${n}.title${suffix}`, values),
      answer: plainText(t, `Faq.Question${n}.paragraph${suffix}`, values),
    };
  });
};

// Nationwide service page, e.g. /en/services/airport-transfer
export async function serviceJsonLd(slug) {
  const config = CONFIG[slug];
  const t = await getTranslations(config.namespace);
  const seo = seoValues(await getLocale());
  const path = `/en/services/${slug}`;
  const countries = await fetchCountries();
  const faq = faqItems(t, config.faq);
  const serviceId = `${url(path)}#service`;

  return graph(
    webPageNode({
      path,
      name: t("metadata.metatitle", seo),
      description: t("metadata.metadescription", seo),
      mainEntity: serviceId,
      hasFaq: faq.length > 0,
    }),
    breadcrumbNode(path, [{ name: SERVICES[slug].name, path }]),
    serviceNode({
      path,
      slug,
      description: t("metadata.metadescription", seo),
      areaServed: countryArea(countries),
      offers: config.offers(null),
    }),
    faq.length ? faqNode(path, faq) : null,
  );
}

// Service page in a city, e.g. /en/france/city-paris/services/airport-transfer
export async function cityServiceJsonLd(slug, city) {
  const config = CONFIG[slug];
  const t = await getTranslations(config.namespace);
  const countrySlug = city.country.slug;
  const cityPath = `/en/${countrySlug}/${city.slug}`;
  const path = `${cityPath}/services/${slug}`;
  const values = cityValues(city);
  const faq = faqItems(t, config.faq, city);
  const serviceId = `${url(path)}#service`;
  const name = `${SERVICES[slug].name} in ${city.nom_ville}`;

  return graph(
    webPageNode({
      path,
      name: plainText(t, "metadata.metatitle_city", values),
      description: plainText(t, "metadata.metadescription_city", values),
      mainEntity: serviceId,
      hasFaq: faq.length > 0,
    }),
    breadcrumbNode(path, [
      { name: city.country.nom_pays, path: `/en/${countrySlug}` },
      { name: city.nom_ville, path: cityPath },
      { name: SERVICES[slug].name, path },
    ]),
    serviceNode({
      path,
      slug,
      name,
      description: plainText(t, "metadata.metadescription_city", values),
      areaServed: cityArea(city),
      offers: config.offers(city.nom_ville),
    }),
    faq.length ? faqNode(path, faq) : null,
  );
}
