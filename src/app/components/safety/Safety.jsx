import { cityVariables, countryVariables } from "@/app/lib/i18n/place-variables";
import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/safety/safety.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay600 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";

export default async function Safety({ variant, finalData }) {
  const t = await getTranslations("Home.Safety");

  let paragraph;

  let paragraph2;

  if (variant === "country") {
    paragraph = t.rich("paragraph_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      ...countryVariables(finalData),
    });

    paragraph2 = t.rich("paragraph2_country", {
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

    paragraph2 = t.rich("paragraph2_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      link: (chunks) => (
        <Link href={`/${finalData.country.slug}`}>{chunks}</Link>
      ),
      ...cityVariables(finalData),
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
    <section
      // Home and country pages: the destination cards below overlap this section by 300px.
      className={`${styles.safetyContainer} ${variant !== "city" ? styles.cardsBelow : ""}`}
    >
      <div className={styles.titleParagraph}>
        <h2 className={noto.className}>
          <i>
            {variant === "country"
              ? t.rich("title_country", { ...countryVariables(finalData), br: () => <br /> })
              : variant === "city"
                ? t.rich("title_city", { ...cityVariables(finalData), br: () => <br /> })
                : t.rich("title", { br: () => <br /> })}
          </i>
        </h2>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{paragraph}</p>
      </div>
      <div className={styles.destinations}>
        <h3 className={noto.className}>
          <i>
            {variant === "country"
              ? t("title2_country", countryVariables(finalData))
              : variant === "city"
                ? t("title2_city", cityVariables(finalData))
                : t("title2")}
          </i>
        </h3>
        <div className={styles.separator}></div>
        <p className={montserrat.className}>{paragraph2}</p>
      </div>
    </section>
  );
}
