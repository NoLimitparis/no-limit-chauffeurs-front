import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/fleet/fleet.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import VehiclesCardsContainer from "./VehiclesCardsContainer";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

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
    </section>
  );
}
