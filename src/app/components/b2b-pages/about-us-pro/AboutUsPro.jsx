import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { getTranslations } from "next-intl/server";
import styles from "./about-us-pro.module.css";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "400"],
  preload: false,
});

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
