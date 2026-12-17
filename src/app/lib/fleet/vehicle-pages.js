// Vehicle pages (/fleet/{slug}): everything comes from the Strapi "vehicle" model.
// Edit a vehicle in Strapi (texts, lists, gallery, rate card link…) and its page
// follows within the hour. Starting prices come from the rate card (pricing/rates.js),
// through the vehicle's "grille_tarifaire" field.
import { COUNTRIES, VEHICLES } from "@/app/lib/pricing/rates";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://wise-treasure-6a6758646d.strapiapp.com").replace(/\/$/, "");

const slugify = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// URL of a vehicle: its Strapi slug, or brand + model when the slug is empty.
const brandModelSlug = (vehicle) =>
  slugify([vehicle.marque_vehicule, vehicle.modele_vehicule].filter(Boolean).join(" "));

export const vehicleSlug = (vehicle) => vehicle.slug?.trim() || brandModelSlug(vehicle);

// "Mercedes-Benz S Class" → "Mercedes-Benz S-Class" when no display name is set.
const defaultName = (vehicle) =>
  [vehicle.marque_vehicule, vehicle.modele_vehicule].filter(Boolean).join(" ").replace(/\b([A-Z]) Class\b/g, "$1-Class");

const lines = (items) => (items ?? []).map((i) => i?.texte?.trim()).filter(Boolean);

function toPage(vehicle) {
  const name = vehicle.nom_affiche?.trim() || defaultName(vehicle);
  const image = vehicle.image_vehicule?.url ?? null;
  const gallery = (vehicle.galerie ?? [])
    .filter((photo) => photo?.url)
    .map((photo) => ({
      src: photo.formats?.large?.url ?? photo.url,
      alt: photo.alternativeText || `${name}, interior`,
    }));
  return {
    slug: vehicleSlug(vehicle),
    // Brand + model address (e.g. mercedes-benz-s-class): still answers and
    // redirects to the Strapi slug, so older links never end on a 404.
    aliases: [brandModelSlug(vehicle)],
    name,
    order: vehicle.ordre_affichage ?? 0,
    category: vehicle.categorie?.trim() || null,
    tagline: vehicle.accroche?.trim() || vehicle.description_vehicule || "",
    intro: (vehicle.introduction ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    description: vehicle.description_vehicule ?? null,
    idealFor: lines(vehicle.ideal_pour),
    equipment: lines(vehicle.equipements),
    specs: (vehicle.caracteristiques ?? []).filter((s) => s?.libelle && s?.valeur),
    image,
    // Detail page: the Strapi gallery first (interior photos lead), then the
    // fleet card photo. The fleet cards keep showing image_vehicule.
    photos: [...gallery, ...(image ? [{ src: image, alt: `${name} with chauffeur, No Limit Chauffeur` }] : [])],
    seats: vehicle.nombre_places,
    luggage: vehicle.nombre_bagages,
    rateId: vehicle.grille_tarifaire ?? null,
    metaTitle: vehicle.meta_title?.trim() || `${name} with Chauffeur in Paris | No Limit Chauffeur`,
    metaDescription: vehicle.meta_description?.trim() || null,
  };
}

// Every published vehicle of the locale, in display order.
export async function getVehiclePages(locale = "en") {
  try {
    const query = new URLSearchParams({ locale, populate: "*", "pagination[pageSize]": "100" });
    const res = await fetch(`${API_URL}/api/vehicles?${query}`, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const { data = [] } = await res.json();
    return data.map(toPage).sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export async function getVehiclePage(slug, locale = "en") {
  const pages = await getVehiclePages(locale);
  const page = pages.find((p) => p.slug === slug) ?? pages.find((p) => p.aliases.includes(slug)) ?? null;
  return { page, pages };
}

// Paris starting prices of the vehicle's rate card category.
export function getParisPrices(page) {
  const index = VEHICLES.findIndex((v) => v.id === page.rateId);
  if (index === -1) return null;
  const paris = COUNTRIES.find((c) => c.id === "france")?.cities.find((c) => c.name === "Paris");
  const price = paris?.prices[index];
  return price ? { transfer: price[0], hourly: price[1], vehicle: VEHICLES[index], index } : null;
}
