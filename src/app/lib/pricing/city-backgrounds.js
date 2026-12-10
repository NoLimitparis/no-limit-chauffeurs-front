// Background photo of each pricing city: the hero image of the city page in Strapi
// (/{country}/city-{name}, e.g. /france/city-paris). Fetched on the server, refreshed hourly.
// Returns { "Paris": "https://…jpg", … } keyed by the city names of COUNTRIES in rates.js.
import { COUNTRIES } from "./rates";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// "Saint-Tropez" -> "saint-tropez", "Megève" -> "megeve", "Lake Como" -> "lake-como"
const slugify = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Strapi slugs are "city-paris", "city-lake-como"… and "zurich".
const citySlug = (slug = "") => slug.replace(/^city-/, "");

const absolute = (src) =>
  src && src.startsWith("/") && API_URL ? `${API_URL.replace(/\/$/, "")}${src}` : src;

export async function getPricingCityBackgrounds(locale = "en") {
  if (!API_URL) return {};
  try {
    const res = await fetch(
      `${API_URL}/api/cities?locale=${locale}&populate=*&pagination[pageSize]=100`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return {};
    const { data = [] } = await res.json();

    const bySlug = new Map(
      data
        .filter((city) => city?.image_hero?.url)
        .map((city) => [citySlug(city.slug), absolute(city.image_hero.url)]),
    );

    return Object.fromEntries(
      COUNTRIES.flatMap((country) => country.cities)
        .map((city) => [city.name, bySlug.get(slugify(city.name))])
        .filter(([, src]) => src),
    );
  } catch {
    // Without Strapi the explorer keeps its plain black background.
    return {};
  }
}
