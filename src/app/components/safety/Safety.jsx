import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/safety/safety.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { Link } from "@/i18n/nvavigation";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default async function Safety({ variant, finalData }) {
  const t = await getTranslations("Home.Safety");

  let paragraph;

  let paragraph2;

  if (variant === "country") {
    paragraph = t.rich("paragraph_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      country: finalData.nom_pays,
      countryAdjective: finalData.adjectif_pays,
    });

    paragraph2 = t.rich("paragraph2_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      country: finalData.nom_pays,
    });
  } else if (variant === "city") {
    paragraph = t.rich("paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: finalData.nom_ville,
      cityAdjective: finalData.adjectif_ville,
    });

    paragraph2 = t.rich("paragraph2_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => (
        <Link href={`/${finalData.country.slug}`}>{chunks}</Link>
      ),
      country: finalData.country.nom_pays,
    });
  } else {
    paragraph = t.rich("paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });

    paragraph2 = t.rich("paragraph2", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });
  }

  return (
    <section className={styles.safetyContainer}>
      <div className={styles.titleParagraph}>
        <h2 className={noto.className}>
          <i
            dangerouslySetInnerHTML={
              variant === "country"
                ? {
                    __html: t("title_country", { country: finalData.nom_pays }),
                  }
                : variant === "city"
                  ? {
                      __html: t("title_city", {
                        cityName: finalData.nom_ville,
                      }),
                    }
                  : { __html: t("title") }
            }
          />
        </h2>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{paragraph}</p>
      </div>
      <div className={styles.destinations}>
        <h3 className={noto.className}>
          <i>
            {variant === "country"
              ? t("title2_country", { country: finalData.nom_pays })
              : variant === "city"
                ? t("title2_city", { country: finalData.country.nom_pays })
                : t("title2")}
          </i>
        </h3>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{paragraph2}</p>
      </div>
    </section>
  );
}
