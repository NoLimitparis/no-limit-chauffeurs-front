import styles from "@/app/styles/professionnals/professionnals-services-container.module.css";
import { getTranslations } from "next-intl/server";
import { Tinos, Montserrat } from "next/font/google";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

export default async function ProfessionnalsServicesContainer() {
  const t = await getTranslations("Home.Professionnals");

  return (
    <section className={styles.professionalsServicesContainer}>
      <div className={styles.title}>
        <h2 className={tinos.className}>
          <i>{t("title")}</i>
        </h2>
        <span className={styles.separator}></span>
        <p className={montserrat.className}>{t("subtitle")}</p>
      </div>
    </section>
  );
}
