import styles from "@/app/styles/safety/city-cards.module.css";
import { getLocale } from "next-intl/server";
import CityCard from "./CityCard";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export default async function CityCards({ params }) {
  const { country, city } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?locale=${strapiLocale(locale)}&filters[country][slug][$eq]=${country}&filters[slug][$ne]=${city}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const cities = data.data;

  return (
    <div className={styles.cityCardsContainer}>
      <div className={styles.cityCards}>
        {cities.map((city) => {
          return <CityCard key={city.id} city={city} country={country} />;
        })}
      </div>
    </div>
  );
}
