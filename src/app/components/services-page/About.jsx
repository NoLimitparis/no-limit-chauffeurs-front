import styles from "@/app/styles/services-page/about/about.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "400"],
  preload: false,
});

export default function About({ title, paragraph }) {
  return (
    <section className={styles.about}>
      <div className={styles.aboutContainer}>
        <h2 className={noto.className}>{title}</h2>
        <span className={styles.separator}></span>

        <p className={`${styles.paragraphAboutUs} ${montserrat.className}`}>
          {paragraph}
        </p>
      </div>
    </section>
  );
}
