import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { alternatesFor, ogBase } from "@/app/lib/i18n/alternates";
import { graph, webPageNode, breadcrumbNode, serviceNode } from "@/app/lib/structured-data/builders";
import { url } from "@/app/lib/structured-data/site";
import { LANDING_LOCALES, LANDING_PAGES, landingPhoto } from "./pages";

// hreflang limited to the languages in which the page exists.
export function landingAlternates(canonicalUrl, locale) {
  const { canonical, languages } = alternatesFor(canonicalUrl, locale);
  const own = (code) => code === "x-default" || LANDING_LOCALES.some(
    (l) => code.toLowerCase() === l || code.toLowerCase().startsWith(`${l}-`),
  );
  return {
    canonical,
    languages: Object.fromEntries(Object.entries(languages).filter(([code]) => own(code))),
  };
}

export async function landingLocale() {
  const locale = await getLocale();
  if (!LANDING_LOCALES.includes(locale)) notFound();
  return locale;
}

export async function landingMetadata(name) {
  const locale = await landingLocale();
  const { path, hero } = LANDING_PAGES[name];
  const t = await getTranslations(`Landing.${name}.metadata`);
  const title = t("title");
  const description = t("description");
  return {
    title,
    description,
    alternates: landingAlternates(url(`/${locale}${path}`), locale),
    openGraph: { ...ogBase(locale), title, description, images: [url(landingPhoto(hero.photo))] },
  };
}

const FRANCE = { "@type": "Country", name: "France" };
const PARIS = { "@type": "City", name: "Paris", containedInPlace: FRANCE };
const EUROPE = { "@type": "Continent", name: "Europe" };
const AREAS = {
  EventsFrance: FRANCE,
  ParisAirShow: PARIS,
  RolandGarros: PARIS,
  ArcDeTriomphe: PARIS,
  ArtBasel: PARIS,
};

export async function landingJsonLd(name) {
  const locale = await getLocale();
  const t = await getTranslations(`Landing.${name}.metadata`);
  const path = `/${locale}${LANDING_PAGES[name].path}`;
  const id = `${url(path)}#service`;
  const title = t("title");
  const description = t("description");
  return graph(
    webPageNode({ path, name: title, description, mainEntity: id }),
    breadcrumbNode(path, [{ name: t("breadcrumb"), path }]),
    serviceNode({ path, id, name: title, description, areaServed: AREAS[name] ?? [FRANCE, EUROPE] }),
  );
}
