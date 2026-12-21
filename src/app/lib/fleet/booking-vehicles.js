import { strapiLocale } from "@/app/lib/i18n/strapi-locale";
const DEFAULT_API_URL = "https://wise-treasure-6a6758646d.strapiapp.com";

// Fetch only the fields needed by the booking form, including every page
// of the published fleet for the active locale.
export async function getBookingVehicleOptions(locale) {
  const apiUrl = (process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL).replace(/\/$/, "");
  const vehicles = new Set();
  try {
    let page = 1;
    let pageCount = 1;
    do {
      const query = new URLSearchParams({
        locale: strapiLocale(locale),
        status: "published",
        "fields[0]": "marque_vehicule",
        "fields[1]": "modele_vehicule",
        "pagination[page]": String(page),
        "pagination[pageSize]": "100",
      });
      const res = await fetch(`${apiUrl}/api/vehicles?${query}`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error(`Fleet API returned ${res.status}`);
      const result = await res.json();
      if (!Array.isArray(result.data)) throw new Error("Invalid fleet response");

      for (const vehicle of result.data) {
        const model = vehicle.modele_vehicule?.trim();
        if (!model) continue;
        const brand = vehicle.marque_vehicule?.trim();
        vehicles.add([brand, model].filter(Boolean).join(" "));
      }
      pageCount = result.meta?.pagination?.pageCount ?? 1;
      page += 1;
    } while (page <= pageCount);
    return [...vehicles];
  } catch (error) {
    console.error("Unable to load booking vehicles:", error.message);
    return [];
  }
}
