import { Noto_Serif_Display, Montserrat } from "next/font/google";
import styles from "@/app/styles/services-page/safety-service/safety-service.module.css";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default function SafetyService({
  title,
  paragraph,
  optionalParagraph,
  optionalTitle,
}) {
  return (
    <section className={styles.safetyServiceContainer}>
      <div className={styles.safetyParagraphContainer}>
        <h2 className={noto.className}>{title && title}</h2>
        <span className={styles.separator} />
        <p className={montserrat.className}>{paragraph && paragraph}</p>
      </div>
      {optionalParagraph && (
        <div className={styles.optionalParagraph}>
          <h2 className={noto.className}>{optionalTitle && optionalTitle}</h2>
          <span className={styles.separator} />
          <p className={montserrat.className}>{optionalParagraph}</p>
        </div>
      )}
    </section>
  );
}
