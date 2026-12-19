import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/arguments/arguments.module.css";
import Arguement from "./Arguement";

export default async function Arguments({ variant, finalData }) {
  const t = await getTranslations("Home.Arguments");

  let paragraphPricing;
  let paragraphComplementary;

  if (variant === "country") {
    paragraphPricing = t.rich("paragraph_pricing_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      country: finalData.nom_pays,
      countryAdjective: finalData.adjectif_pays,
    });

    paragraphComplementary = t.rich(
      "paragraph_complementary_services_country",
      {
        br: () => <br />,
        strong: (chunks) => <strong>{chunks}</strong>,
        country: finalData.nom_pays,
        countryAdjective: finalData.adjectif_pays,
      }
    );
  } else if (variant === "city") {
    paragraphPricing = t.rich("paragraph_pricing_country", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: finalData.nom_ville,
      country: finalData.country.nom_pays,
    });

    paragraphComplementary = t.rich("paragraph_complementary_services_city", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
      cityName: finalData.nom_ville,
      cityAdjective: finalData.adjectif_ville,
    });
  } else {
    paragraphComplementary = t.rich("paragraph_complementary_services", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });

    paragraphPricing = t.rich("paragraph_pricing", {
      br: () => <br />,
      strong: (chunks) => <strong>{chunks}</strong>,
    });
  }

  return (
    <section className={styles.argumentsContainer}>
      <div className={styles.arguments}>
        <Arguement
          src={"/arguments/icon-complementary-services.svg"}
          width={140}
          height={150}
          alt={t("alt_icon_complementary_services")}
          htmlContent={paragraphComplementary}
          title={t("title_complementary_services")}
        />
        <Arguement
          src={"/arguments/icon-pricing.svg"}
          width={150}
          height={150}
          alt={t("alt_icon_pricing")}
          htmlContent={paragraphPricing}
          title={t("title_pricing")}
        />
      </div>
    </section>
  );
}
