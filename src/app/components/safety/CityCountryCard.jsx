import { cityVariables } from "@/app/lib/i18n/place-variables";
import styles from "@/app/styles/safety/city-country-card.module.css";
import { notoSerifDisplay700 as noto, montserrat400_600 as montserrat } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";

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
            href={`/${country}/${city.slug}`}
            className={montserrat.className}
          >
            {t("button_text", cityVariables(city))}
          </Link>
        </div>
      </div>
    </div>
  );
}
