import styles from "@/app/styles/safety/city-country-cards.module.css";
import CityCountryCard from "./CityCountryCard";
import { getLocale } from "next-intl/server";

export default async function CityCountryCards({ params }) {
  const { country } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[country][slug][$eq]=${country}&locale=${locale}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const cities = data.data;
  console.log(data);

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
