import { montserrat400_700 as montserrat, notoSerifDisplay700 as noto } from "@/app/fonts";
import { getTranslations } from "next-intl/server";
import styles from "./about-us-pro.module.css";

export default async function AboutUsPro({ title, paragraph }) {
  const t = await getTranslations("Home.AboutUs");

  return (
    <section className={styles.aboutUs}>
      <div className={styles.aboutUsContainer}>
        <h2 className={noto.className}>
          <i>{title}</i>
        </h2>

        <span className={styles.separator}></span>

        <p className={`${styles.paragraphAboutUs} ${montserrat.className}`}>
          {paragraph}
        </p>
      </div>
    </section>
  );
}
