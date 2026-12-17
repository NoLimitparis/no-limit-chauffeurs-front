import { montserrat400_700 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import styles from "./paragraph.module.css";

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
