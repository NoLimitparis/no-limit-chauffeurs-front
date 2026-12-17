import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/fleet/fleet.module.css";
import { notoSerifDisplay600 as noto } from "@/app/fonts";
import VehiclesCardsContainer from "./VehiclesCardsContainer";
import CtaButton from "@/app/components/layout/CtaButton";

export default async function Fleet({ variant } = {}) {
  const t = await getTranslations("Home.Fleet");

  return (
    <section className={`${styles.fleetContainer} ${variant === "dday" ? styles.dday : ""}`}>
      <div className={styles.title}>
        <h2 className={noto.className}>
          <i>{t("title")}</i>
        </h2>
        <span className={styles.separator}></span>
      </div>
      <VehiclesCardsContainer variant={variant} />
      <CtaButton href="/pricing">{t("pricing_button")}</CtaButton>
    </section>
  );
}
