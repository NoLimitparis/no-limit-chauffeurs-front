import { montserrat400 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import styles from "./about.module.css";
import Paragraph from "../reusable/paragraph/Paragraph";

export default function About({
  background,
  mainTitle,
  mainParagraph,
  title2,
  paragraph2,
  title3,
  paragraph3,
}) {
  return (
    <section
      style={{
        background: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className={`${styles.aboutContainer} ${montserrat.className}`}
    >
      <div className={styles.about}>
        <Paragraph
          fontStyle={"italic"}
          title={mainTitle}
          paragraph={mainParagraph}
          maxWidthTitle={"1294px"}
          maxWidthParagraph={"740px"}
          fontSize={"45px"}
        />
        <Paragraph
          title={title2}
          paragraph={paragraph2}
          maxWidthTitle={"592px"}
          maxWidthParagraph={"592px"}
          fontSize={"40px"}
        />
        <Paragraph
          title={title3}
          paragraph={paragraph3}
          maxWidthTitle={"592px"}
          maxWidthParagraph={"592px"}
          fontSize={"40px"}
        />
      </div>
    </section>
  );
}
