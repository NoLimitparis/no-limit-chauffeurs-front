import DdayParagraph from "./DdayParagraph";
import { ResponsiveIcon } from "./ResponsiveArt";
import styles from "./dday.module.css";

export default function TextSection({ icon, mobileIcon, ...paragraphProps }) {
  return (
    <section className={`${styles.centerSection} ${icon ? styles.iconSection : styles.compact}`}>
      <DdayParagraph
        {...paragraphProps}
        beforeTitle={icon && <ResponsiveIcon file={icon} mobileFile={mobileIcon} className={styles.landmarkIcon} />}
      />
    </section>
  );
}
