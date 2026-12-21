import { cityVariables, countryVariables } from "@/app/lib/i18n/place-variables";
import styles from "@/app/styles/why/why.module.css";
import { Link } from "@/i18n/nvavigation";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay600 as noto, montserrat400_600_700 as montserrat } from "@/app/fonts";

export default async function Why({ variant, finalData }) {
  const t = await getTranslations("Home.Why");

  let paragraph;
  if (variant === "country") {
    paragraph = t.rich("paragraph_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...countryVariables(finalData),
    });
  } else if (variant === "city") {
    paragraph = t.rich("paragraph_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...cityVariables(finalData),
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
