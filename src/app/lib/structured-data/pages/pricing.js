// JSON-LD of the pricing page: /en/pricing
// Every starting price of the grid, by country and city, VAT included.
import { getTranslations } from "next-intl/server";
import { COUNTRIES } from "@/app/lib/pricing/rates";
import {
  graph,
  webPageNode,
  breadcrumbNode,
  cityOffers,
  url,
  IDS,
} from "../builders";

const PATH = "/en/pricing";

export async function pricingJsonLd() {
  const t = await getTranslations("PricingPage");
  const catalogId = `${url(PATH)}#pricing`;

  return graph(
    webPageNode({
      path: PATH,
      name: t("metatitle"),
      description: t("metadescription"),
      mainEntity: catalogId,
    }),
    breadcrumbNode(PATH, [{ name: "Pricing", path: PATH }]),
    {
      "@type": "OfferCatalog",
      "@id": catalogId,
      name: "Chauffeur service starting prices in Europe",
      description: t("intro"),
      provider: { "@id": IDS.organization },
      itemListElement: COUNTRIES.map((country) => ({
        "@type": "OfferCatalog",
        name: `Chauffeur service prices in ${country.name}`,
        itemListElement: country.cities.map((city) => ({
          "@type": "OfferCatalog",
          name: `Chauffeur service prices in ${city.name}`,
          itemListElement: cityOffers(city.name, { pageUrl: url(PATH) }),
        })),
      })),
    },
  );
}
