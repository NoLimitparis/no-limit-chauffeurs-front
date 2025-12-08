import styles from "@/app/styles/contact/contact.module.css";
import { Tinos, Montserrat } from "next/font/google";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default async function Contact({ variant, finalData }) {
  const t = await getTranslations("Home.Contact");

  let paragraph =
    variant === "country"
      ? t.raw("description_country")
      : variant === "city"
      ? t.raw("description_city")
      : t("description");

  if (variant === "country") {
    paragraph = paragraph
      .replaceAll("{country}", finalData.nom_pays)
      .replaceAll("{countryAdjective}", finalData.adjectif_pays);
  }

  if (variant === "city") {
    paragraph = paragraph
      .replaceAll("{cityName}", finalData.nom_ville)
      .replaceAll("{cityAdjective}", finalData.adjectif_ville);
  }

  return (
    <section className={styles.contactContainer}>
      <div className={styles.contact}>
        <h2 className={tinos.className}>
          <i>
            {variant === "country"
              ? t("title_country", { country: finalData.nom_pays })
              : variant === "city"
              ? t("title_city", { cityName: finalData.nom_ville })
              : t("title")}
          </i>
        </h2>
        <div className={styles.separator}></div>
        <p
          className={montserrat.className}
          dangerouslySetInnerHTML={{ __html: paragraph }}
        />
        <div className={`${styles.ctaButton} ${montserrat.className}`}>
          <div className={styles.overlayButton}></div>
          <Link href={"/contact"}>{t("button_cta")}</Link>
        </div>
      </div>
    </section>
  );
}
