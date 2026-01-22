import styles from "@/app/styles/services-page/hero/hero.module.css";
import { Noto_Serif_Display } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
});

export default function Hero({ title }) {
  return (
    <section className={styles.heroContainer}>
      <div className={styles.heroTitle}>
        <h1 className={noto.className}>{title && title}</h1>
      </div>
    </section>
  );
}
