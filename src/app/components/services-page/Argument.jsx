import styles from "@/app/styles/services-page/argument/argument.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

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
