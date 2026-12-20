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

// Default texts when Strapi leaves a field empty, per locale.
const FALLBACK = {
  en: { interior: (n) => `${n}, interior`, main: (n) => `${n} with chauffeur, No Limit Chauffeur`, title: (n) => `${n} with Chauffeur in Paris | No Limit Chauffeur` },
  fr: { interior: (n) => `${n}, intérieur`, main: (n) => `${n} avec chauffeur, No Limit Chauffeur`, title: (n) => `${n} avec chauffeur à Paris | No Limit Chauffeur` },
  it: { interior: (n) => `${n}, interni`, main: (n) => `${n} con autista, No Limit Chauffeur`, title: (n) => `${n} con autista a Parigi | No Limit Chauffeur` },
  es: { interior: (n) => `${n}, interior`, main: (n) => `${n} con chófer, No Limit Chauffeur`, title: (n) => `${n} con chófer en París | No Limit Chauffeur` },
};

// Strapi media alt texts are shared by all locales (written in English):
// translate the usual patterns for the French and Italian pages.
const frenchAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Classe $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 avec chauffeur : sièges arrière en cuir blanc")
    .replace(/^(.+) interior: dashboard and front seats$/, "Intérieur $1 : tableau de bord et sièges avant")
    .replace(/^(.+) in black, front view$/, "$1, carrosserie noire, vue de face")
    .replace(/^(.+) in black, rear view$/, "$1, carrosserie noire, vue arrière");

// Same patterns for the Italian pages.
const italianAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Classe $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 con autista: sedili posteriori in pelle bianca")
    .replace(/^(.+) interior: dashboard and front seats$/, "Interni $1: plancia e sedili anteriori")
    .replace(/^(.+) in black, front view$/, "$1 nera, vista frontale")
    .replace(/^(.+) in black, rear view$/, "$1 nera, vista posteriore");

// Same patterns for the Spanish pages.
const spanishAlt = (alt) =>
  alt
    .replace(/\b([SEV])-Class\b/g, "Clase $1")
    .replace(/^(.+) with chauffeur: rear seats in white leather$/, "$1 con chófer: asientos traseros de piel blanca")
    .replace(/^(.+) interior: dashboard and front seats$/, "Interior del $1: salpicadero y asientos delanteros")
    .replace(/^(.+) in black, front view$/, "$1 en negro, vista frontal")
    .replace(/^(.+) in black, rear view$/, "$1 en negro, vista trasera");

const ALT = { fr: frenchAlt, it: italianAlt, es: spanishAlt };

function toPage(vehicle, locale = "en") {
  const fb = FALLBACK[locale] ?? FALLBACK.en;
  const name = vehicle.nom_affiche?.trim() || defaultName(vehicle);
  const image = vehicle.image_vehicule?.url ?? null;
  const gallery = (vehicle.galerie ?? [])
    .filter((photo) => photo?.url)
    .map((photo) => ({
      src: photo.formats?.large?.url ?? photo.url,
      alt: photo.alternativeText ? (ALT[locale] ?? ((x) => x))(photo.alternativeText) : fb.interior(name),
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
    photos: [...gallery, ...(image ? [{ src: image, alt: fb.main(name) }] : [])],
    seats: vehicle.nombre_places,
    luggage: vehicle.nombre_bagages,
    rateId: vehicle.grille_tarifaire ?? null,
    metaTitle: vehicle.meta_title?.trim() || fb.title(name),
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
    return data.map((v) => toPage(v, locale)).sort((a, b) => a.order - b.order);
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
