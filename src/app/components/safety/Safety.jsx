import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/safety/safety.module.css";
import { Tinos, Montserrat } from "next/font/google";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function Safety({ variant, finalData }) {
  const t = await getTranslations("Home.Safety");

  let paragraph =
    variant === "country"
      ? t.raw("paragraph_country")
      : variant === "city"
      ? t.raw("paragraph_city")
      : t.raw("paragraph");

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

  let paragraph2 =
    variant === "country"
      ? t.raw("paragraph2_country")
      : variant === "city"
      ? t.raw("paragraph2_city")
      : t.raw("paragraph2");

  if (variant === "country") {
    paragraph2 = paragraph2.replaceAll("{country}", finalData.nom_pays);
  }

  if (variant === "city") {
    paragraph2 = paragraph2.replaceAll("{country}", finalData.country.nom_pays);
  }

  return (
    <section className={styles.safetyContainer}>
      <div className={styles.titleParagraph}>
        <h2 className={tinos.className}>
          <i
            dangerouslySetInnerHTML={
              variant === "country"
                ? {
                    __html: t("title_country", { country: finalData.nom_pays }),
                  }
                : variant === "city"
                ? { __html: t("title_city", { cityName: finalData.nom_ville }) }
                : { __html: t("title") }
            }
          />
        </h2>
        <div className={styles.separator}></div>
        <p
          className={montserrat.className}
          dangerouslySetInnerHTML={{ __html: paragraph }}
        />
      </div>
      <div className={styles.destinations}>
        <h3 className={tinos.className}>
          <i>
            {variant === "country"
              ? t("title2_country", { country: finalData.nom_pays })
              : variant === "city"
              ? t("title2_city", { country: finalData.country.nom_pays })
              : t("title2")}
          </i>
        </h3>
        <div className={styles.separator}></div>
        <p
          className={montserrat.className}
          dangerouslySetInnerHTML={{ __html: paragraph2 }}
        />
      </div>
    </section>
  );
}
