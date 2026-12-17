import styles from "@/app/styles/services-page/subHero/subHero.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay600Italic as noto } from "@/app/fonts";

export default function SubHero({
  paragraph,
  title,
  optionalParagraph,
  optionalTitle,
  maxWidth,
}) {
  return (
    <section className={styles.subHeroContainer}>
      <div style={{ maxWidth: maxWidth }} className={styles.paragraphContainer}>
        <h2 className={noto.className}>{title && title}</h2>
        <span className={styles.separator} />
        <p className={montserrat.className}>{paragraph && paragraph}</p>
      </div>
      {optionalParagraph && (
        <div
          style={{ maxWidth: maxWidth }}
          className={styles.paragraphContainer}
        >
          <h2 className={noto.className}>{optionalTitle}</h2>
          <span className={styles.separator} />
          <p className={montserrat.className}>{optionalParagraph}</p>
        </div>
      )}
    </section>
  );
}
