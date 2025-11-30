import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/fleet/fleet.module.css";
import { Tinos, Montserrat } from "next/font/google";
import VehiclesCardsContainer from "./VehiclesCardsContainer";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

export default async function Fleet() {
  const t = await getTranslations("Home.Fleet");

  return (
    <section className={styles.fleetContainer}>
      <div className={styles.title}>
        <h2 className={tinos.className}>
          <i>{t("title")}</i>
        </h2>
        <span className={styles.separator}></span>
        <p className={montserrat.className}>{t("subtitle")}</p>
      </div>
      <VehiclesCardsContainer />
    </section>
  );
}
