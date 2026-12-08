import DdayParagraph from "./DdayParagraph";
import { DdayBackground } from "./ResponsiveArt";
import styles from "./dday.module.css";

export default function GlassSection({
  desktop, mobile, fade = false, dark = false, separatePhoto = false,
  align = "center", ...paragraphProps
}) {
  return (
    <section className={`${styles.glass} ${align === "left" ? styles.glassLeft : ""} ${separatePhoto ? styles.separatePhoto : ""} ${dark ? styles.dark : ""}`}>
      <DdayBackground desktop={desktop} mobile={mobile} fade={fade} />
      <div className={styles.glassCard}>
        <DdayParagraph align={align} {...paragraphProps} />
      </div>
    </section>
  );
}
