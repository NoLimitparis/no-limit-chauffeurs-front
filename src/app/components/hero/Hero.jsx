import styles from "@/app/styles/hero/hero.module.css";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import { getTranslations } from "next-intl/server";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300"],
  preload: false,
});

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

export default async function Hero() {
  const t = await getTranslations("Home.Hero");

  return (
    <section className={styles.heroContainer}>
      <div className={styles.hero}>
        <h1 className={noto.className}>
          <i>{t("title")}</i>
        </h1>
        <h2 className={montserrat.className}>{t("subtitle")}</h2>
      </div>
    </section>
  );
}
