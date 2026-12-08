// JSON-LD of the home page: /en
import { getTranslations } from "next-intl/server";
import { graph, webPageNode, IDS } from "../builders";

export async function homeJsonLd() {
  const t = await getTranslations("Home.metadata");

  return graph(
    webPageNode({
      path: "/en",
      name: t("metatitle").trim(),
      description: t("metadescription"),
      mainEntity: IDS.organization,
      breadcrumb: false,
    }),
  );
}
