import styles from "@/app/styles/contact/contact.module.css";
import { notoSerifDisplay600 as noto, montserrat400_600_700 as montserrat } from "@/app/fonts";
import { getTranslations } from "next-intl/server";
import CtaButton from "@/app/components/layout/CtaButton";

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
      cityAdjective: finalData.adjectif_ville,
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
        <CtaButton href="/contact">{t("button_cta")}</CtaButton>
      </div>
    </section>
  );
}
