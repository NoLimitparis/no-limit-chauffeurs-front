// JSON-LD for the seven D-Day private chauffeur tour pages.
import { seoValues } from "@/app/lib/pricing/seo";
import { getLocale, getTranslations } from "next-intl/server";
import { graph, webPageNode, breadcrumbNode, serviceNode, url } from "../builders";

const NORMANDY = {
  "@type": "AdministrativeArea",
  name: "Normandy",
  containedInPlace: { "@type": "Country", name: "France" },
};

const destination = (name) => ({
  "@type": "Place",
  name,
  containedInPlace: NORMANDY,
});

const PAGES = {
  "normandy-dday-tours": {
    namespace: "Dday.NormandyDdayTours",
    areaServed: NORMANDY,
  },
  "utah-beach": {
    namespace: "Dday.UtahBeach",
    areaServed: destination("Utah Beach"),
  },
  "gold-beach": {
    namespace: "Dday.GoldBeach",
    areaServed: destination("Gold Beach"),
  },
  "american-cemetery-normandy": {
    namespace: "Dday.AmericanCemeteryNormandy",
    areaServed: destination("Normandy American Cemetery"),
  },
  "normandy-tours-from-paris": {
    namespace: "Dday.NormandyToursFromParis",
    areaServed: [
      { "@type": "City", name: "Paris", containedInPlace: { "@type": "Country", name: "France" } },
      NORMANDY,
    ],
  },
  "private-normandy-tours": {
    namespace: "Dday.PrivateNormandyTours",
    areaServed: NORMANDY,
  },
  "omaha-beach": {
    namespace: "Dday.OmahaBeach",
    areaServed: destination("Omaha Beach"),
  },
};

export async function ddayTourJsonLd(slug) {
  const { namespace, areaServed } = PAGES[slug];
  const locale = await getLocale();
  const t = await getTranslations(namespace);
  const seo = seoValues(await getLocale());
  const path = `/${locale}/dday/${slug}`;
  const serviceId = `${url(path)}#service`;
  const name = t("metadata.title", seo);
  const description = t("metadata.description", seo);

  const breadcrumbs = [];
  if (slug !== "normandy-dday-tours") {
    const parent = await getTranslations("Dday.NormandyDdayTours");
    breadcrumbs.push({
      name: parent("metadata.breadcrumb"),
      path: `/${locale}/dday/normandy-dday-tours`,
    });
  }
  breadcrumbs.push({ name: t("metadata.breadcrumb"), path });

  return graph(
    webPageNode({ path, name, description, mainEntity: serviceId }),
    breadcrumbNode(path, breadcrumbs),
    serviceNode({
      path,
      id: serviceId,
      name,
      description,
      areaServed,
    }),
  );
}
