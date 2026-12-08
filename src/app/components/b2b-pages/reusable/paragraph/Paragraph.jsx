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
  className = "",
  beforeTitle,
  afterSeparator,
  titleClassName = "",
  style,
}) {
  return (
    <div className={`${styles.paragraph} ${montserrat.className} ${className}`} style={style}>
      {beforeTitle}
      <h2
        style={{
          maxWidth: maxWidthTitle,
          fontSize: fontSize,
          fontStyle: fontStyle,
        }}
        className={`${noto.className} ${titleClassName}`}
      >
        {title}
      </h2>
      <span className={styles.separator} />
      {afterSeparator}
      <p style={{ maxWidth: maxWidthParagraph }}>{paragraph}</p>
    </div>
  );
}
