import styles from "@/app/styles/safety/city-card.module.css";
import { Link } from "@/i18n/nvavigation";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

export default async function CityCard({ city, country }) {
  return (
    <div
      className={styles.cityCard}
      style={{
        backgroundImage: `url(${city.image_hero.url})`,
      }}
    >
      <div className={`${styles.countryNameButton} ${montserrat.className}`}>
        <div className={styles.overlay}></div>
        <Link href={`/${country}/${city.slug}`}>{city.nom_ville}</Link>
      </div>
    </div>
  );
}
