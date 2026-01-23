import styles from "@/app/styles/services-page/subHero/subHero.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "400"],
});

export default function SubHero({ paragraph, title }) {
  return (
    <section className={styles.subHeroContainer}>
      <div className={styles.paragraphContainer}>
        <h2 className={noto.className}>{title && title}</h2>
        <span className={styles.separator} />
        <p className={montserrat.className}>{paragraph && paragraph}</p>
      </div>
    </section>
  );
}
