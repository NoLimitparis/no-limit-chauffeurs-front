// JSON-LD of the country pages (/en/{country}) and city pages (/en/{country}/{city}).
import {
  graph,
  webPageNode,
  breadcrumbNode,
  serviceNode,
  cityOffers,
  aggregateOffer,
  cityArea,
  countryArea,
  url,
  cleanText,
  faqNode,
} from "../builders";

// country: the Strapi country, with its cities (populate=*).
export function countryJsonLd(country) {
  const path = `/en/${country.slug}`;
  const serviceId = `${url(path)}#service`;
  const cities = (country.cities ?? []).filter((c) => c.slug);

  return graph(
    webPageNode({
      path,
      type: "CollectionPage",
      name: cleanText(country.meta_title),
      description: cleanText(country.meta_description ?? country.description_card),
      mainEntity: serviceId,
    }),
    breadcrumbNode(path, [{ name: country.nom_pays, path }]),
    serviceNode({
      path,
      id: serviceId,
      name: `Chauffeur service in ${country.nom_pays}`,
      description: cleanText(country.description_card ?? country.meta_description),
      areaServed: countryArea([country]),
      offers: [
        aggregateOffer(0, { countryName: country.nom_pays }),
        aggregateOffer(1, { unit: "hour", countryName: country.nom_pays }),
      ],
    }),
    cities.length
      ? {
          "@type": "ItemList",
          "@id": `${url(path)}#cities`,
          name: `Our destinations in ${country.nom_pays}`,
          itemListElement: cities.map((city, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: city.nom_ville,
            url: url(`${path}/${city.slug}`),
          })),
        }
      : null,
  );
}

// city: the Strapi city, with its country (populate=*).
// faq: [{ question, answer }] from the city's faq_ville field, when shown on the page.
export function cityJsonLd(city, faq = []) {
  const countryPath = `/en/${city.country.slug}`;
  const path = `${countryPath}/${city.slug}`;
  const serviceId = `${url(path)}#service`;

  return graph(
    webPageNode({
      path,
      name: cleanText(city.meta_title),
      description: cleanText(city.meta_description),
      mainEntity: serviceId,
      hasFaq: faq.length > 0,
    }),
    breadcrumbNode(path, [
      { name: city.country.nom_pays, path: countryPath },
      { name: city.nom_ville, path },
    ]),
    serviceNode({
      path,
      id: serviceId,
      name: `Chauffeur service in ${city.nom_ville}`,
      description: cleanText(city.description_ville ?? city.meta_description),
      areaServed: cityArea(city),
      offers: cityOffers(city.nom_ville, { pageUrl: url("/en/pricing") }),
    }),
    faq.length ? faqNode(path, faq) : null,
  );
}
