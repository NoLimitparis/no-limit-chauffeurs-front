import styles from "@/app/styles/pricing/pricing-hero.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";
import PricingDownloads from "./PricingDownloads";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400"],
  preload: false,
});

export default async function PricingHero() {
  const t = await getTranslations("PricingPage");

  return (
    <section className={styles.hero}>
      <h1 className={noto.className}>{t("title")}</h1>
      <p className={`${styles.subtitle} ${montserrat.className}`}>
        {t("subtitle")}
      </p>
      <Image src={"/separator.svg"} width={118} height={1} alt="" />
      <p className={`${styles.intro} ${montserrat.className}`}>{t("intro")}</p>
      <div className={montserrat.className}>
        <PricingDownloads />
      </div>
    </section>
  );
}
