import styles from "@/app/styles/hero/hero.module.css";
import { notoSerifDisplay700 as noto, montserrat300 as montserrat } from "@/app/fonts";
import TripadvisorBadge from "@/app/components/tripadvisor/TripadvisorBadge";
import { getTranslations } from "next-intl/server";

export default async function Hero() {
  const t = await getTranslations("Home.Hero");

  return (
    <section className={styles.heroContainer}>
      <div className={styles.hero}>
        <h1 className={noto.className}>
          <i>{t("title")}</i>
        </h1>
        <h2 className={montserrat.className}>{t("subtitle")}</h2>
        <div className={styles.badge}>
          <TripadvisorBadge />
        </div>
      </div>
    </section>
  );
}
