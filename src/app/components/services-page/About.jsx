import styles from "@/app/styles/services-page/about/about.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay600Italic as noto } from "@/app/fonts";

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
