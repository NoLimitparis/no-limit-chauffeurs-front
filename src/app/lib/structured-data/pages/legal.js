// JSON-LD of the terms and conditions and sitemap pages.
import { getTranslations } from "next-intl/server";
import { graph, webPageNode, breadcrumbNode } from "../builders";

export async function termsJsonLd() {
  const t = await getTranslations("TermsAndConditions");
  const path = "/en/terms-and-conditions";

  return graph(
    webPageNode({
      path,
      name: t("metadata.title"),
      description: t("metadata.description"),
    }),
    breadcrumbNode(path, [{ name: "Terms and conditions", path }]),
  );
}

export function sitemapPageJsonLd() {
  const path = "/en/sitemap";

  return graph(
    webPageNode({
      path,
      name: "Sitemap | No Limit Chauffeur",
      description: "All the pages of the No Limit Chauffeur website.",
    }),
    breadcrumbNode(path, [{ name: "Sitemap", path }]),
  );
}
