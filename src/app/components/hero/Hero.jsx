import styles from "@/app/styles/hero/hero.module.css";
import { Montserrat, Tinos } from "next/font/google";
import { getTranslations } from "next-intl/server";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300"],
});

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

export default async function Hero() {
  const t = await getTranslations("Home.Hero");

  return (
    <section className={styles.heroContainer}>
      <div className={styles.hero}>
        <h1 className={tinos.className}>
          <i>{t("title")}</i>
        </h1>
        <h2 className={montserrat.className}>{t("subtitle")}</h2>
      </div>
    </section>
  );
}
