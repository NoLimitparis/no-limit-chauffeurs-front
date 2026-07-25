import { Montserrat, Noto_Serif_Display } from "next/font/google";
import styles from "./about.module.css";
import Paragraph from "../reusable/paragraph/Paragraph";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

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
