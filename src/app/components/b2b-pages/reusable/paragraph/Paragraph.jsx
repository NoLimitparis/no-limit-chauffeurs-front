import { Montserrat, Noto_Serif_Display } from "next/font/google";
import styles from "./paragraph.module.css";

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

export default function Paragraph({
  title,
  paragraph,
  maxWidthTitle,
  maxWidthParagraph,
  fontSize,
  fontStyle,
}) {
  return (
    <div className={`${styles.paragraph} ${montserrat.className}`}>
      <h2
        style={{
          maxWidth: maxWidthTitle,
          fontSize: fontSize,
          fontStyle: fontStyle,
        }}
        className={noto.className}
      >
        {title}
      </h2>
      <span className={styles.separator} />
      <p style={{ maxWidth: maxWidthParagraph }}>{paragraph}</p>
    </div>
  );
}
