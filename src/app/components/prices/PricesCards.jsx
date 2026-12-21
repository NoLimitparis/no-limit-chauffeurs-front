import styles from "@/app/styles/prices/prices-cards.module.css";
import { getLocale } from "next-intl/server";
import VehiclePriceCard from "./VehiclePriceCard";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export default async function PricesCards() {
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/vehicles?populate=*&locale=${strapiLocale(locale)}`,
    { next: { revalidate: 3600 } },
  );

  const data = await res.json();

  const vehicles = data.data;

  console.log(data.data);

  return (
    <section className={styles.pricesCardsContainer}>
      <div className={styles.pricesCards}>
        {vehicles &&
          vehicles.map((vehicle) => {
            return <VehiclePriceCard key={vehicle.id} vehicle={vehicle} />;
          })}
      </div>
    </section>
  );
}
