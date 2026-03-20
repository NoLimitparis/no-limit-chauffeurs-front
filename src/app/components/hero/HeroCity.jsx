import styles from "@/app/styles/hero/hero-city.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat, Roboto } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300"],
  preload: false,
});

export default async function HeroCountry({ finalData }) {
  const t = await getTranslations("City.HeroCity");
  return (
    <section
      className={styles.heroCountryContainer}
      style={{
        background: `url(${finalData.image_hero.url})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      <div className={styles.title}>
        <h1 className={noto.className}>
          {t("title")}{" "}
          <span className={roboto.className}>{finalData.nom_ville}</span>
        </h1>
        <div className={styles.button}>
          <div className={styles.overlay}></div>
          <p className={roboto.className}>
            <Link href={"/contact"}>{t("contact_text")}</Link>
          </p>
        </div>
      </div>
      <div className={styles.subTitle}>
        <h2 className={noto.className}>
          {t("subtitle1", { cityName: finalData.nom_ville })}{" "}
          <span className={montserrat.className}>{t("subtitle2")}</span>
        </h2>
      </div>
    </section>
  );
}
