import styles from "@/app/styles/safety/country-cards.module.css";
import { getLocale } from "next-intl/server";
import CountryCard from "./CountryCard";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export default async function CountryCards() {
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${strapiLocale(locale)}&populate=*`,
    { next: { revalidate: 3600 } },
  );

  const data = await res.json();
  const country = data.data;

  return (
    <div className={styles.countryCardsContainer}>
      <div className={styles.countryCards}>
        {country.map((country) => {
          return <CountryCard key={country.id} country={country} />;
        })}
      </div>
    </div>
  );
}
