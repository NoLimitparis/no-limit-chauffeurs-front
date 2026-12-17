import { montserrat400_700 as montserrat, notoSerifDisplay600Italic as noto } from "@/app/fonts";
import styles from "@/app/styles/services-page/safety-service/safety-service.module.css";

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
