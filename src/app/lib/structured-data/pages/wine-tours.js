// JSON-LD of the ten wine tour pages (/en/wine-tours/…).
import { getTranslations } from "next-intl/server";
import { graph, webPageNode, breadcrumbNode, serviceNode, url } from "../builders";

const REGIONS = {
  alsace: { namespace: "Vineyards.Alsace", region: "Alsace" },
  beaujolais: { namespace: "Vineyards.Beaujolais", region: "Beaujolais" },
  bordeaux: { namespace: "Vineyards.Bordeaux", region: "Bordeaux" },
  burgundy: { namespace: "Vineyards.Burgundy", region: "Burgundy" },
  champagne: { namespace: "Vineyards.Champagne", region: "Champagne" },
  languedoc: { namespace: "Vineyards.Languedoc", region: "Languedoc" },
  "loire-valley": { namespace: "Vineyards.LoireValley", region: "Loire Valley" },
  normandy: { namespace: "Vineyards.Normandy", region: "Normandy" },
  provence: { namespace: "Vineyards.Provence", region: "Provence" },
  "rhone-valley": { namespace: "Vineyards.RhoneValley", region: "Rhône Valley" },
};

export async function wineTourJsonLd(slug) {
  const { namespace, region } = REGIONS[slug];
  const t = await getTranslations(namespace);
  const path = `/en/wine-tours/${slug}`;
  const serviceId = `${url(path)}#service`;

  return graph(
    webPageNode({
      path,
      name: t("metadata.title"),
      description: t("metadata.description"),
      mainEntity: serviceId,
    }),
    breadcrumbNode(path, [{ name: `Wine tour in ${region}`, path }]),
    serviceNode({
      path,
      id: serviceId,
      name: `Wine tour with private chauffeur in ${region}`,
      description: t("metadata.description"),
      areaServed: {
        "@type": "AdministrativeArea",
        name: region,
        containedInPlace: { "@type": "Country", name: "France" },
      },
    }),
  );
}
