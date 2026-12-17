import styles from "@/app/styles/pricing/pricing-hero.module.css";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay700Italic as noto, montserrat300_400 as montserrat } from "@/app/fonts";
import Image from "next/image";
import PricingHeroBackdrop from "./PricingHeroBackdrop";

export default async function PricingHero() {
  const t = await getTranslations("PricingPage");

  return (
    <section className={styles.hero}>
      <PricingHeroBackdrop />
      <h1 className={noto.className}>{t("title")}</h1>
      <p className={`${styles.subtitle} ${montserrat.className}`}>
        {t("subtitle")}
      </p>
      <Image src={"/separator.svg"} width={118} height={1} alt="" />
      <p className={`${styles.intro} ${montserrat.className}`}>{t("intro")}</p>
    </section>
  );
}
