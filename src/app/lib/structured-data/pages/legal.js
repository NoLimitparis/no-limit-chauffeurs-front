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


export async function salesTermsJsonLd() {
  const t = await getTranslations("SalesTerms.metadata");
  const path = "/en/general-terms-and-conditions-of-sale";
  return graph(
    webPageNode({ path, name: t("title"), description: t("description") }),
    breadcrumbNode(path, [{ name: "General Terms and Conditions of Sale", path }]),
  );
}


export async function legalNoticeJsonLd() {
  const t = await getTranslations("LegalNoticePage");
  const path = "/en/legal-notice";
  return graph(
    webPageNode({ path, name: t("metadata.title"), description: t("metadata.description") }),
    breadcrumbNode(path, [{ name: t("title"), path }]),
  );
}

export async function privacyJsonLd() {
  const t = await getTranslations("PrivacyPolicy");
  const path = "/en/privacy-policy";
  return graph(
    webPageNode({ path, name: t("metadata.title"), description: t("metadata.description") }),
    breadcrumbNode(path, [{ name: t("title"), path }]),
  );
}
