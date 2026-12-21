import { notFound } from "next/navigation";
import { strapiLocale } from "./strapi-locale";

// Both metadata and page content use the same localized Strapi document.
// Match the country as well as the city slug to avoid serving another city's
// content or publishing an incorrect canonical URL.
async function findPlace(collection, locale, filters) {
  const params = new URLSearchParams({
    locale: strapiLocale(locale),
    populate: "*",
    ...filters,
  });
  const result = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/${collection}?${params}`,
    { next: { revalidate: 3600 } },
  );
  if (!result.ok) throw new Error(`Strapi ${collection}: HTTP ${result.status}`);
  const { data } = await result.json();
  if (!data?.[0]) notFound();
  return data[0];
}

export async function getCity(locale, countrySlug, citySlug) {
  const city = await findPlace("cities", locale, {
    "filters[country][slug][$eq]": countrySlug,
    "filters[slug][$eq]": citySlug,
  });
  if (!city.country) notFound();
  return city;
}

export function getCountry(locale, countrySlug) {
  return findPlace("countries", locale, { "filters[slug][$eq]": countrySlug });
}
