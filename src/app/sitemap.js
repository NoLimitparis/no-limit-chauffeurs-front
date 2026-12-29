import { alternatesFor } from "./lib/i18n/alternates";
import { getVehiclePages } from "@/app/lib/fleet/vehicle-pages";
import { SITE_URL as canonicalSiteUrl } from "./lib/structured-data/site";
import { FRANCE_TOURS_PATH } from "./lib/tours/navigation";
import { LANDING_LOCALES, LANDING_PAGES } from "./lib/landing/pages";
import { landingAlternates } from "./lib/landing/metadata";

const SITE_URL = (process.env.SITE_URL ?? canonicalSiteUrl).replace(/\/$/, "");
const STRAPI_URL =
  process.env.STRAPI_URL ?? "https://wise-treasure-6a6758646d.strapiapp.com";

export default async function sitemap() {
  const LOCALES = ["en", "en-in", "fr", "it", "es", "pt", "de", "nl", "ru", "zh", "ko", "ja", "tr", "ar"];

  //Pages statiques

  const staticUrls = LOCALES.flatMap((locale) => {
    return [
      {
        url: `${SITE_URL}/${locale}${FRANCE_TOURS_PATH}`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/london-stansted`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/sabadell`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/orly`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/malpensa`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/luton`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/london-city`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/linate`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/le-bourget`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/heathrow`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/gatwick`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/fiumicino`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/el-prat`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/ciampino`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/charles-de-gaulle`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/airports/bergamo`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/normandy-dday-tours`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/utah-beach`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/gold-beach`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/american-cemetery-normandy`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/normandy-tours-from-paris`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/private-normandy-tours`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/dday/omaha-beach`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/contact`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/pricing`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/general-terms-and-conditions-of-sale`,
        lastModified: new Date("2026-12-16"),
      },
      {
        url: `${SITE_URL}/${locale}/terms-and-conditions`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/privacy-policy`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/legal-notice`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/services/wedding-chauffeur`,
        lastModified: new Date(),
      },

      {
        url: `${SITE_URL}/${locale}/services/airport-transfer`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/services/private-chauffeur`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/services/hourly-chauffeur`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/services/luxury-vtc`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/professionals/wedding-planners`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/professionals/event-organizers`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/professionals/travel-agencies`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/professionals/conciergeries`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/bordeaux`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/burgundy`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/champagne`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/provence`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/loire-valley`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/alsace`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/rhone-valley`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/beaujolais`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/languedoc`,
        lastModified: new Date(),
      },
      {
        url: `${SITE_URL}/${locale}/wine-tours/normandy`,
        lastModified: new Date(),
      },
    ];
  });

  // Pages pays

  const countriesRes = await fetch(`${STRAPI_URL}/api/countries`, {
    next: { revalidate: 3600 },
  });
  const countriesData = await countriesRes.json();
  const countries = countriesData.data;

  const countriesPages = LOCALES.flatMap((locale) => {
    return countries.flatMap((country) => {
      return [
        {
          url: `${SITE_URL}/${locale}/${country.slug}`,
          lastModified: new Date(),
        },
      ];
    });
  });

  // Vehicle pages (/fleet/{slug}), from Strapi
  const vehicles = await getVehiclePages("en");
  const vehiclePages = LOCALES.flatMap((locale) =>
    vehicles.map(({ slug }) => ({ url: `${SITE_URL}/${locale}/fleet/${slug}`, lastModified: new Date() })),
  );

  //Pages villes

  const citiesRes = await fetch(`${STRAPI_URL}/api/cities?populate=*`, {
    next: { revalidate: 3600 },
  });
  const citiesData = await citiesRes.json();
  const cities = citiesData.data;

  const citiesPage = LOCALES.flatMap((locale) => {
    return cities.flatMap((city) => {
      return [
        {
          url: `${SITE_URL}/${locale}/${city.country.slug}/${city.slug}`,
          lastModified: new Date(),
        },
      ];
    });
  });

  const cityServicesPages = LOCALES.flatMap((locale) => {
    return cities.flatMap((city) => {
      return [
        {
          url: `${SITE_URL}/${locale}/${city.country.slug}/${city.slug}/services/airport-transfer`,
          lastModified: new Date(),
        },
        {
          url: `${SITE_URL}/${locale}/${city.country.slug}/${city.slug}/services/private-chauffeur`,
          lastModified: new Date(),
        },
        {
          url: `${SITE_URL}/${locale}/${city.country.slug}/${city.slug}/services/hourly-chauffeur`,
          lastModified: new Date(),
        },
        {
          url: `${SITE_URL}/${locale}/${city.country.slug}/${city.slug}/services/wedding-chauffeur`,
          lastModified: new Date(),
        },
        {
          url: `${SITE_URL}/${locale}/${city.country.slug}/${city.slug}/services/luxury-vtc`,
          lastModified: new Date(),
        },
      ];
    });
  });

  // hreflang: each URL lists its equivalents in every language (en, en-in, fr, it, es, pt, de, nl, ru, zh, ko, ja).
  const withLanguages = (entry) => {
    const locale = LOCALES.find(
      (l) => entry.url === `${SITE_URL}/${l}` || entry.url.startsWith(`${SITE_URL}/${l}/`),
    );
    if (!locale) return entry;
    const { canonical, languages } = alternatesFor(entry.url, locale);
    return { ...entry, url: canonical, alternates: { languages } };
  };

  // Pages designed in December 2026: only the languages in which they exist.
  const landingPages = LANDING_LOCALES.flatMap((locale) =>
    Object.values(LANDING_PAGES).map(({ path }) => {
      const { canonical, languages } = landingAlternates(`${SITE_URL}/${locale}${path}`, locale);
      return { url: canonical, lastModified: new Date(), alternates: { languages } };
    }),
  );

  return [
    ...staticUrls,
    ...countriesPages,
    ...citiesPage,
    ...vehiclePages,
    ...cityServicesPages,
  ]
    .map(withLanguages)
    .concat(landingPages);
}
