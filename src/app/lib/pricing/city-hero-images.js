// Hero images of the cities, from Strapi, keyed by normalized city name
// ("Megève" → "megeve"). The pricing grid (rates.js) names cities in English,
// so the names are always read from the English entries: a translated name
// ("Genève", "Barcelone", "Côme"…) would never match and the city would show
// no photo. The photo itself is the same in every language.
export const cityKey = (name = "") =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

export async function getCityHeroImages() {
  const base = process.env.NEXT_PUBLIC_API_URL ?? "https://wise-treasure-6a6758646d.strapiapp.com";
  const query =
    "locale=en&fields[0]=nom_ville" +
    "&populate[image_hero][fields][0]=url&populate[image_hero][fields][1]=formats" +
    "&pagination[pageSize]=100";
  try {
    const res = await fetch(`${base}/api/cities?${query}`, { next: { revalidate: 3600 } });
    if (!res.ok) return {};
    const { data = [] } = await res.json();
    return Object.fromEntries(
      data
        .filter((city) => city?.nom_ville && city.image_hero?.url)
        .map((city) => {
          const image = city.image_hero;
          // The large format is enough for a full-width hero and much lighter than the original.
          return [cityKey(city.nom_ville), image.formats?.large?.url ?? image.url];
        }),
    );
  } catch {
    // Without Strapi the hero keeps its default dark background.
    return {};
  }
}
