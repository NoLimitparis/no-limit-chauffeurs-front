import styles from "@/app/styles/safety/city-country-card.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600"],
  preload: false,
});

export default async function CityCountryCard({ city, country }) {
  const t = await getTranslations("Country.City_Country_Cards");

  return (
    <div
      className={styles.cityCountryCard}
      style={{
        backgroundImage: `linear-gradient(
      180deg,
      rgba(56, 56, 56, 0.06) 14.79%,
      rgba(56, 56, 56, 0.87) 65.98%
    ),
    url("${city.image_hero.url}")`,
      }}
    >
      <div className={styles.overlay}></div>
      <div className={styles.titleDescription}>
        <h3 className={noto.className}>{city.nom_ville}</h3>
        <p className={montserrat.className}>{city.description_ville}</p>
      </div>
      <div className={styles.ctaContainer}>
        <p className={montserrat.className}>{t("label_button")}</p>
        <div className={styles.button}>
          <div className={styles.buttonOverlay}></div>
          <Link
            href={`${country}/${city.slug}`}
            className={montserrat.className}
          >
            {t("button_text", { cityName: city.nom_ville })}
          </Link>
        </div>
      </div>
    </div>
  );
}
