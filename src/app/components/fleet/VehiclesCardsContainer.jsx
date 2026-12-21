import { getLocale } from "next-intl/server";
import styles from "@/app/styles/fleet/vehicles-cards-container.module.css";
import VehicleCard from "./VehicleCard";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export default async function VehiclesCardsContainer({ variant } = {}) {
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/vehicles?locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const vehicles = data.data;
  // D-Day design places the three Mercedes classes first, then Maybach,
  // Range Rover and Sprinter. Keep API data and availability authoritative.
  const order = ["Mercedes-Benz E Class", "Mercedes-Benz S Class", "Mercedes-Benz V Class",
    "Mercedes-Maybach S Class", "Range Rover", "Mercedes-Benz Bus Sprinter"];
  const rank = (v) => {
    const key = [v.marque_vehicule, v.modele_vehicule].filter(Boolean).join(" ");
    const index = order.indexOf(key);
    return index === -1 ? order.length : index;
  };
  // "Display order" set in Strapi wins; otherwise keep the previous order.
  const hasOrder = vehicles.some((v) => v.ordre_affichage > 0);
  const displayVehicles = hasOrder
    ? [...vehicles].sort((a, b) => (a.ordre_affichage || 99) - (b.ordre_affichage || 99))
    : variant === "dday" ? [...vehicles].sort((a, b) => rank(a) - rank(b)) : vehicles;

  return (
    <div className={`${styles.cardsContainer} ${variant === "dday" ? styles.dday : ""}`}>
      {displayVehicles.map((vehicle) => {
        return <VehicleCard vehicle={vehicle} key={vehicle.id} />;
      })}
    </div>
  );
}
