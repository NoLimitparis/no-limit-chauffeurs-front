import DdayParagraph from "./DdayParagraph";
import { DdayPhoto } from "./ResponsiveArt";
import styles from "./dday.module.css";

export default function SplitSection({
  desktop, mobile, border, mobileBorder, map = false, reverse = false, compact = false,
  align = "left", ...paragraphProps
}) {
  return (
    <section className={`${styles.split} ${compact ? styles.compact : ""}`}>
      <div className={`${styles.splitInner} ${reverse ? styles.reverse : ""}`}>
        <DdayPhoto desktop={desktop} mobile={mobile} border={border} mobileBorder={mobileBorder} map={map} />
        <DdayParagraph align={align} {...paragraphProps} className={styles.splitCopy} />
      </div>
    </section>
  );
}
