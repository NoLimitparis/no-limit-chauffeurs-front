import { getLocale, getTranslations } from "next-intl/server";
import { graph, webPageNode, breadcrumbNode, url } from "../builders";
import { wineTours, ddayTours } from "@/app/lib/tours/destinations";
import { FRANCE_TOURS_PATH } from "@/app/lib/tours/navigation";

export async function toursOverviewJsonLd() {
  const locale = await getLocale();
  const t = await getTranslations("ToursOverview");
  const path = `/${locale}${FRANCE_TOURS_PATH}`;
  const listId = `${url(path)}#tours`;
  const entries = [
    ...wineTours.map((tour) => ({ ...tour, namespace: "WineCards" })),
    ...ddayTours.map((tour) => ({ ...tour, namespace: "DdayCards" })),
  ];

  return graph(
    webPageNode({
      path, type: "CollectionPage", name: t("metadata.title"),
      description: t("metadata.description"), mainEntity: listId,
    }),
    breadcrumbNode(path, [{ name: t("Hero.title"), path }]),
    {
      "@type": "ItemList",
      "@id": listId,
      name: t("metadata.title"),
      numberOfItems: entries.length,
      itemListElement: entries.map((tour, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "WebPage",
          name: t(`${tour.namespace}.${tour.slug}.title`),
          url: url(`/${locale}${tour.href}`),
        },
      })),
    },
  );
}
