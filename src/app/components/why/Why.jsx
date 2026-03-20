import styles from "@/app/styles/why/why.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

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

export default async function Why({ variant, finalData }) {
  const t = await getTranslations("Home.Why");

  let paragraph;
  if (variant === "country") {
    paragraph = t.rich("paragraph_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      countryAdjective: finalData.adjectif_pays,
      country: finalData.nom_pays,
    });
  } else if (variant === "city") {
    paragraph = t.rich("paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: finalData.nom_ville,
    });
  } else {
    paragraph = t.rich("paragraph", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });
  }

  return (
    <section className={styles.whyContainer}>
      <h2 className={noto.className}>
        <i>{t("title")}</i>
      </h2>
      <div className={styles.separator}></div>
      <div className={styles.whyContent}>
        <div className={styles.paragraphContainer}>
          <div className={styles.paragraphButton}>
            <p className={montserrat.className}>{paragraph}</p>
            <div className={`${styles.buttonContact} ${montserrat.className}`}>
              <div className={styles.overlay}></div>
              <Link href={"/contact"}>{t("button_text")}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
