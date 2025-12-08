import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/arguments/arguments.module.css";
import Arguement from "./Arguement";

export default async function Arguments({ variant, finalData }) {
  const t = await getTranslations("Home.Arguments");

  let paragraphPricing =
    variant === "country"
      ? t.raw("paragraph_pricing_country")
      : variant === "city"
      ? t.raw("paragraph_pricing_city")
      : t.raw("paragraph_pricing");

  let paragraphComplementary =
    variant === "country"
      ? t.raw("paragraph_complementary_services_country")
      : variant === "city"
      ? t.raw("paragraph_complementary_services_city")
      : t.raw("paragraph_complementary_services");

  if (variant === "country") {
    paragraphPricing = paragraphPricing.replaceAll(
      "{country}",
      finalData.nom_pays
    );

    paragraphComplementary = paragraphComplementary
      .replaceAll("{country}", finalData.nom_pays)
      .replaceAll("{countryAdjective}", finalData.adjectif_pays);
  }

  if (variant === "city") {
    paragraphComplementary = paragraphComplementary
      .replaceAll("{cityName}", finalData.nom_ville)
      .replaceAll("{cityAdjective}", finalData.adjectif_ville);

    paragraphPricing = paragraphPricing.replaceAll(
      "{cityName}",
      finalData.nom_ville
    );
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
