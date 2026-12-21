import styles from "@/app/styles/safety/city-country-cards.module.css";
import CityCountryCard from "./CityCountryCard";
import { getLocale } from "next-intl/server";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export default async function CityCountryCards({ params }) {
  const { country } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[country][slug][$eq]=${country}&locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const cities = data.data;

  return (
    <div className={styles.cityCountryCardsContainer}>
      <div className={styles.cityCountryCards}>
        {cities.map((city) => {
          return (
            <CityCountryCard key={city.id} city={city} country={country} />
          );
        })}
      </div>
    </div>
  );
}
