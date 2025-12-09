import styles from "@/app/styles/safety/city-card.module.css";
import { Link } from "@/i18n/nvavigation";
import { Montserrat } from "next/font/google";
import { getLocale } from "next-intl/server";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600"],
});

export default async function CityCard({ city, country }) {
  const locale = await getLocale();

  return (
    <div
      className={styles.cityCard}
      style={{
        backgroundImage: `url(${process.env.NEXT_PUBLIC_API_URL}${city.image_hero.url})`,
      }}
    >
      <div className={`${styles.countryNameButton} ${montserrat.className}`}>
        <div className={styles.overlay}></div>
        <Link
          href={`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${country}/${city.slug}`}
        >
          {city.nom_ville}
        </Link>
      </div>
    </div>
  );
}
