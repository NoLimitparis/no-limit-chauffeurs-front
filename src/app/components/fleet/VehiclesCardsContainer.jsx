import { getLocale } from "next-intl/server";
import styles from "@/app/styles/fleet/vehicles-cards-container.module.css";
import VehicleCard from "./VehicleCard";

export default async function VehiclesCardsContainer() {
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/vehicles?locale=${locale}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const vehicles = data.data;

  return (
    <div className={styles.cardsContainer}>
      {vehicles.map((vehicle) => {
        return <VehicleCard vehicle={vehicle} key={vehicle.id} />;
      })}
    </div>
  );
}
