import styles from "@/app/styles/prices/hero-prices.module.css";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay600Italic as noto, montserrat400 as montserrat } from "@/app/fonts";

export default async function HeroPrices() {
  const t = await getTranslations("PricesPage");

  return (
    <div className={styles.hero}>
      <div className={styles.title}>
        <h1 className={noto.className}>{t("title")}</h1>
        <span className={styles.separator}></span>
        <p className={montserrat.className}>{t("subtitle")}</p>
      </div>
    </div>
  );
}
