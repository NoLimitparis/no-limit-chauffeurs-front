// Vehicle detail pages (/fleet/{slug}): one page per vehicle of the fleet.
// Photo, seats, luggage and short description come from Strapi (/api/vehicles),
// with the values below as a fallback. Prices come from the rate card (pricing/rates.js).
// To add interior photos: put them in /public/fleet/{slug}/ and list them in `gallery` ({ src, alt }).
// Current interior photos: Unsplash and Pexels (free licences, commercial use allowed).
import { COUNTRIES } from "@/app/lib/pricing/rates";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://wise-treasure-6a6758646d.strapiapp.com").replace(/\/$/, "");
const MEDIA = "https://wise-treasure-6a6758646d.media.strapiapp.com";

export const VEHICLE_PAGES = [
  {
    slug: "mercedes-s-class",
    match: ["Mercedes-Benz", "S Class"],
    rateId: "s-class",
    category: "First-class sedan",
    name: "Mercedes-Benz S-Class",
    tagline: "The reference for business travel and evenings in Paris.",
    intro:
      "The S-Class is the car our clients choose when every detail counts: a calm, spacious rear cabin to work, call or simply rest between two appointments, and the discreet presence of a professional chauffeur.",
    idealFor: ["Business meetings and roadshows", "Airport and station transfers", "Evenings, dinners and events", "VIP guests and executives"],
    fallback: { seats: 3, luggage: 2, image: `${MEDIA}/mercedes_class_s_737aad6f29.avif` },
    equipment: ["Generous rear legroom", "Quiet, insulated cabin", "Climate control", "Luggage space for your stay", "Professional chauffeur"],
    gallery: [
      { src: "/fleet/mercedes-s-class/interieur-ambiance.webp", alt: "Mercedes-Benz S-Class cabin with ambient lighting" },
      { src: "/fleet/mercedes-s-class/portiere.webp", alt: "Mercedes-Benz S-Class door panel with Burmester speaker" },
      { src: "/fleet/mercedes-s-class/tableau-de-bord.webp", alt: "Mercedes-Benz S-Class dashboard" },
    ],
  },
  {
    slug: "mercedes-maybach",
    match: ["Mercedes-Maybach", "S Class"],
    rateId: "maybach",
    category: "Ultra-luxury limousine",
    name: "Mercedes-Maybach S-Class",
    tagline: "The ultimate expression of comfort, privacy and prestige.",
    intro:
      "For the most demanding guests, the Maybach brings a level of refinement and silence that turns every journey into a private lounge. A natural choice for heads of delegation, celebrities and very special occasions.",
    idealFor: ["VIP and celebrity transport", "Weddings and gala evenings", "Official visits and delegations", "Palace hotel guests"],
    fallback: { seats: 3, luggage: 2, image: `${MEDIA}/mercedes_maybach_d0c4f85bd8.avif` },
    equipment: ["Extended rear cabin with exceptional legroom", "Exceptionally quiet, refined interior", "Climate control", "Discreet, elegant arrival", "Professional chauffeur"],
    gallery: [
      { src: "/fleet/mercedes-maybach/logo.webp", alt: "Maybach emblem" },
    ],
  },
  {
    slug: "mercedes-e-class",
    match: ["Mercedes-Benz", "E Class"],
    rateId: "e-class",
    category: "Business sedan",
    name: "Mercedes-Benz E-Class",
    tagline: "Elegant, efficient and discreet for everyday luxury.",
    intro:
      "The E-Class combines comfort and efficiency for city transfers and business trips. A refined choice for travellers who want a premium chauffeur service at the right price.",
    idealFor: ["Airport and station transfers", "Business trips in the city", "Hotel to meeting transfers", "Solo travellers and couples"],
    fallback: { seats: 3, luggage: 2, image: `${MEDIA}/mercedes_class_e_623d9a4449.avif` },
    equipment: ["Comfortable rear seats", "Quiet, smooth ride", "Climate control", "Agile in city traffic", "Professional chauffeur"],
    gallery: [
      { src: "/fleet/mercedes-e-class/tableau-de-bord.webp", alt: "Mercedes-Benz E-Class dashboard and screens" },
      { src: "/fleet/mercedes-e-class/poste-de-conduite.webp", alt: "Mercedes-Benz E-Class driver area" },
    ],
  },
  {
    slug: "mercedes-v-class",
    match: ["Mercedes-Benz", "V Class"],
    rateId: "v-class",
    category: "Executive van",
    name: "Mercedes-Benz V-Class",
    tagline: "Lounge-style comfort for families and small groups.",
    intro:
      "Spacious and versatile, the V-Class welcomes up to seven passengers and their luggage. Families, teams and small delegations travel together, in comfort, with room to relax.",
    idealFor: ["Families with luggage", "Small groups and teams", "Airport transfers with several suitcases", "Day trips and private tours"],
    fallback: { seats: 7, luggage: 7, image: `${MEDIA}/mercedes_class_v_dfdd5478d2.avif` },
    equipment: ["Seven comfortable seats", "Large luggage space", "Wide sliding doors", "Climate control", "Professional chauffeur"],
    gallery: [],
  },
  {
    slug: "range-rover",
    match: [null, "Range Rover"],
    rateId: "range-rover",
    category: "Luxury SUV",
    name: "Range Rover",
    tagline: "Prestige and presence, in the city as in the mountains.",
    intro:
      "Powerful and prestigious, the Range Rover is ideal for long-distance journeys and for making a statement on arrival. In winter, it is our vehicle of choice for the Alps.",
    idealFor: ["Long-distance journeys", "Ski resorts in the Alps", "Arrivals that make a statement", "Clients who prefer an SUV"],
    fallback: { seats: 3, luggage: 4, image: `${MEDIA}/range_rover_c61aba04af.avif` },
    equipment: ["Four-wheel drive", "High, commanding seating position", "Spacious boot", "Winter-ready for the Alps: snow tyres and chains on board", "Climate control", "Professional chauffeur"],
    gallery: [
      { src: "/fleet/range-rover/interieur.webp", alt: "Range Rover interior with light leather seats" },
      { src: "/fleet/range-rover/autobiography.webp", alt: "Range Rover Autobiography illuminated door sill" },
    ],
  },
  {
    slug: "mercedes-sprinter",
    match: ["Mercedes-Benz", "Bus Sprinter"],
    rateId: null,
    category: "Premium minibus",
    name: "Mercedes-Benz Sprinter",
    tagline: "High-capacity comfort for groups and delegations.",
    intro:
      "Up to 19 passengers travel together with their luggage. The Sprinter is designed for corporate delegations, events and group transfers, with the same standard of service as our sedans.",
    idealFor: ["Corporate delegations", "Events and conferences", "Group airport transfers", "Weddings: transport for guests"],
    fallback: { seats: 19, luggage: 12, image: `${MEDIA}/Whats_App_Image_2026_03_24_at_14_35_34_f4c555afd2.avif` },
    equipment: ["Up to 19 seats: the whole group travels together", "Space for up to 12 suitcases", "Climate control", "Professional chauffeur"],
    gallery: [
      { src: "/fleet/mercedes-sprinter/sieges.webp", alt: "Mercedes-Benz Sprinter black leather passenger seats" },
      { src: "/fleet/mercedes-sprinter/porte-coulissante.webp", alt: "Mercedes-Benz Sprinter with sliding door open" },
    ],
  },
];

export const getVehiclePage = (slug) => VEHICLE_PAGES.find((v) => v.slug === slug);

// Paris starting prices for this vehicle, from the rate card.
export function getParisPrices(page) {
  if (!page.rateId) return null;
  const france = COUNTRIES.find((c) => c.id === "france");
  const paris = france?.cities.find((c) => c.name === "Paris");
  const index = ["e-class", "v-class", "s-class", "range-rover", "maybach"].indexOf(page.rateId);
  const price = paris?.prices[index];
  return price ? { transfer: price[0], hourly: price[1] } : null;
}

// Strapi data (photo, seats, luggage, description) for every vehicle page, keyed by slug.
export async function getFleetData(locale = "en") {
  let vehicles = [];
  try {
    const res = await fetch(`${API_URL}/api/vehicles?locale=${locale}&populate=*`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) vehicles = (await res.json()).data ?? [];
  } catch {
    // Fall back to the values above.
  }

  return Object.fromEntries(
    VEHICLE_PAGES.map((page) => {
      const [brand, model] = page.match;
      const found = vehicles.find(
        (v) => v.modele_vehicule === model && (brand === null || v.marque_vehicule === brand),
      );
      return [
        page.slug,
        {
          seats: found?.nombre_places ?? page.fallback.seats,
          luggage: found?.nombre_bagages ?? page.fallback.luggage,
          image: found?.image_vehicule?.url ?? page.fallback.image,
          description: found?.description_vehicule ?? null,
        },
      ];
    }),
  );
}

// Slug of the page for a Strapi vehicle (used to make fleet cards clickable).
export function slugForVehicle(vehicle) {
  return VEHICLE_PAGES.find(({ match: [brand, model] }) =>
    vehicle.modele_vehicule === model && (brand === null || vehicle.marque_vehicule === brand),
  )?.slug;
}
