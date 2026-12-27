import styles from "@/app/styles/hero/hero-country.module.css";
import { Link } from "@/i18n/nvavigation";
import TripadvisorBadge from "@/app/components/tripadvisor/TripadvisorBadge";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay600Italic as noto, montserrat400 as montserrat, roboto300 as roboto } from "@/app/fonts";

export default async function HeroCountry({ variant, finalData }) {
  const t = await getTranslations("Country.HeroCountry");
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
          <span className={roboto.className}>{finalData.nom_pays}</span>
        </h1>
        <div className={styles.button}>
          <div className={styles.overlay}></div>
          <p className={roboto.className}>
            <Link href={"/contact"}>{t("contact_text")}</Link>
          </p>
        </div>
        <TripadvisorBadge />
      </div>
      <div className={styles.subTitle}>
        <h2 className={noto.className}>
          {t("subtitle1", { country: finalData.nom_pays })}{" "}
          <span className={montserrat.className}>{t("subtitle2")}</span>
        </h2>
      </div>
    </section>
  );
}
