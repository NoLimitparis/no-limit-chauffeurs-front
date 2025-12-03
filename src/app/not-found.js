import styles from "@/app/styles/404/404.module.css";
import Image from "next/image";
import { Tinos, Montserrat } from "next/font/google";
import { getTranslations } from "next-intl/server";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400"],
});

export default async function NotFound() {
  const t = await getTranslations("404");

  return (
    <section className={styles.errorContainer}>
      <div className={styles.error}>
        <Image src={"/logo.svg"} width={313} height={138} alt={t("alt")} />
        <div className={styles.errorAndCode}>
          <h1 className={tinos.className}>{t("code")}</h1>
          <p className={montserrat.className}>{t("message")}</p>
        </div>
        <p className={`${montserrat.className} ${styles.information}`}>
          {t("information")}
        </p>
      </div>
    </section>
  );
}
