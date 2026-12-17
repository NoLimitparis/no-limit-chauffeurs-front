import styles from "@/app/styles/services-page/argument/argument.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";

export default function Argument({ title, paragraph, maxWidth }) {
  return (
    <div
      style={maxWidth && { maxWidth: maxWidth }}
      className={styles.argumentContainer}
    >
      <h2 className={noto.className}>{title && title}</h2>
      <span className={styles.separator} />
      <p className={montserrat.className}>{paragraph && paragraph}</p>
    </div>
  );
}
