import { seoValues } from "@/app/lib/pricing/seo";
import { getLocale, getTranslations } from "next-intl/server";
import { graph, webPageNode, breadcrumbNode, serviceNode, url } from "../builders";

import { AIRPORTS } from "@/app/lib/airports/catalog";

export async function airportJsonLd(slug) {
  const airport = AIRPORTS[slug];
  const locale = await getLocale();
  const t = await getTranslations(airport.namespace);
  const seo = seoValues(await getLocale());
  const path = `/${locale}/airports/${slug}`;
  const serviceId = `${url(path)}#service`;
  const name = t("metadata.title", seo);
  const description = t("metadata.description", seo);
  const airportPlace = {
    "@type": "Airport",
    name: airport.name,
    iataCode: airport.code,
    containedInPlace: { "@type": "Country", name: airport.country },
  };
  return graph(
    webPageNode({ path, name, description, mainEntity: serviceId }),
    breadcrumbNode(path, [
      { name: "Airport Transfer", path: `/${locale}/services/airport-transfer` },
      { name: t("metadata.breadcrumb"), path },
    ]),
    serviceNode({
      path, slug: "airport-transfer", id: serviceId, name, description,
      areaServed: [
        airportPlace,
        { "@type": "City", name: airport.city, containedInPlace: { "@type": "Country", name: airport.country } },
      ],
    }),
  );
}
