import styles from "@/app/styles/services/services.module.css";
import { getTranslations } from "next-intl/server";
import { Tinos, Montserrat } from "next/font/google";
import Image from "next/image";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function Services() {
  const t = await getTranslations("Home.Services");

  return (
    <section className={styles.services}>
      <div className={styles.servicesContainer}>
        <div className={styles.title}>
          <h2 className={tinos.className}>
            <i>{t("title")}</i>
          </h2>
          <Image
            src={"/separator.svg"}
            width={118}
            height={1}
            alt="separator"
          />
          <p className={montserrat.className}>{t("subtitle")}</p>
        </div>
      </div>
    </section>
  );
}
