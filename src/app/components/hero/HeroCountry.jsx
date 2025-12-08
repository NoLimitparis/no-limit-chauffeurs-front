import styles from "@/app/styles/hero/hero-country.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { Tinos, Montserrat, Roboto } from "next/font/google";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300"],
});

export default async function HeroCountry({ variant, finalData }) {
  const t = await getTranslations("Country.HeroCountry");
  if (variant === "country") {
    return (
      <section
        className={styles.heroCountryContainer}
        style={{
          background: `url(${process.env.NEXT_PUBLIC_API_URL}${finalData.image_hero.url})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className={styles.title}>
          <h1 className={tinos.className}>
            {t("title")}{" "}
            <span className={roboto.className}>{finalData.nom_pays}</span>
          </h1>
          <div className={styles.button}>
            <div className={styles.overlay}></div>
            <p className={roboto.className}>
              <Link href={"/contact"}>{t("contact_text")}</Link>
            </p>
          </div>
        </div>
        <div className={styles.subTitle}>
          <h2 className={tinos.className}>
            {t("subtitle1", { country: finalData.nom_pays })}{" "}
            <span className={montserrat.className}>{t("subtitle2")}</span>
          </h2>
        </div>
      </section>
    );
  } else {
    return (
      <section
        className={styles.heroCountryContainer}
        style={{
          background: `url(${process.env.NEXT_PUBLIC_API_URL}${finalData.image_hero.url})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className={styles.title}>
          <h1 className={tinos.className}>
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
          <h2 className={tinos.className}>
            {t("subtitle1", { country: finalData.nom_ville })}{" "}
            <span className={montserrat.className}>{t("subtitle2")}</span>
          </h2>
        </div>
      </section>
    );
  }
}
