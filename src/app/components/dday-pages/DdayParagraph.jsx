import { notoSerifDisplay600_700Italic as italicFont } from "@/app/fonts";
import Paragraph from "@/app/components/b2b-pages/reusable/paragraph/Paragraph";
import styles from "./dday.module.css";

export default function DdayParagraph({
  title,
  paragraph,
  italic = true,
  align = "center",
  titleSize = 45,
  mobileTitleSize = titleSize === 40 && !italic ? 25 : 30,
  titleWidth,
  beforeTitle,
  afterSeparator,
  className = "",
}) {
  return (
    <Paragraph
      title={title}
      paragraph={paragraph}
      titleClassName={italic ? italicFont.className : ""}
      className={`${styles.copy} ${align === "left" ? styles.left : ""} ${className}`}
      fontSize={`${titleSize}px`}
      style={{ "--mobile-heading": `${mobileTitleSize}px` }}
      maxWidthTitle={titleWidth ? `${titleWidth}px` : undefined}
      maxWidthParagraph="740px"
      beforeTitle={beforeTitle}
      afterSeparator={afterSeparator}
    />
  );
}
