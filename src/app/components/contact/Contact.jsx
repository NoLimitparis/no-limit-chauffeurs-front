import styles from "@/app/styles/contact/contact.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  preload: false,
});

export default async function Contact({ variant, finalData }) {
  const t = await getTranslations("Home.Contact");

  let paragraph;
  if (variant === "country") {
    paragraph = t.rich("description_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      country: finalData.nom_pays,
      countryAdjective: finalData.adjectif_pays,
    });
  } else if (variant === "city") {
    paragraph = t.rich("description_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: finalData.nom_ville,
      cityAdjective: finalData.adjectif_pays,
    });
  } else {
    paragraph = t.rich("description", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });
  }

  return (
    <section className={styles.contactContainer}>
      <div className={styles.contact}>
        <h2 className={noto.className}>
          <i>
            {variant === "country"
              ? t("title_country", { country: finalData.nom_pays })
              : variant === "city"
                ? t("title_city", { cityName: finalData.nom_ville })
                : t("title")}
          </i>
        </h2>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{paragraph}</p>
        <div className={`${styles.ctaButton} ${montserrat.className}`}>
          <div className={styles.overlayButton}></div>
          <Link href={"/contact"}>{t("button_cta")}</Link>
        </div>
      </div>
    </section>
  );
}
