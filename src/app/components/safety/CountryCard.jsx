import { countryVariables } from "@/app/lib/i18n/place-variables";
import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/safety/country-card.module.css";
import { notoSerifDisplay700 as noto, montserrat400_600 as montserrat } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";

export default async function CountryCard({ country }) {
  const t = await getTranslations("Home.Country_Cards");
  return (
    <div
      className={styles.countryCard}
      style={{
        background: `url(${country.image_carte.url})`,
      }}
    >
      <div className={styles.overlay}></div>
      <div className={styles.title}>
        <h3 className={noto.className}>{country.nom_pays}</h3>
        <span className={styles.separator}></span>
        <p className={montserrat.className}>{country.description_card}</p>
      </div>
      <div className={styles.buttonContainer}>
        <p className={montserrat.className}>{t("label_button")}</p>
        <div className={`${styles.button} ${montserrat.className}`}>
          <div className={styles.buttonOverlay}></div>
          <Link href={`/${country.slug}`}>
            {t("button_text", countryVariables(country))}
          </Link>
        </div>
      </div>
    </div>
  );
}
