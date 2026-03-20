import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/safety/country-card.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { Link } from "@/i18n/nvavigation";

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
            {t("button_text", { country: country.nom_pays })}
          </Link>
        </div>
      </div>
    </div>
  );
}
