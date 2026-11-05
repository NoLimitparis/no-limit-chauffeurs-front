import { Montserrat, Noto_Serif_Display } from "next/font/google";
import styles from "./about.module.css";
import Paragraph from "../../b2b-pages/reusable/paragraph/Paragraph";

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
  title4,
  paragraph4,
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
      <div
        className={styles.about}
        style={!paragraph2 ? { maxWidth: "894px" } : { maxWidth: "1670px" }}
      >
        <Paragraph
          fontStyle={"italic"}
          title={mainTitle}
          paragraph={mainParagraph}
          maxWidthTitle={"746px"}
          maxWidthParagraph={"740px"}
          fontSize={"45px"}
        />
        {paragraph2 && paragraph3 && (
          <div className={styles.midParagraphs}>
            <Paragraph
              title={title2}
              paragraph={paragraph2}
              maxWidthTitle={"746px"}
              maxWidthParagraph={"740px"}
              fontSize={"40px"}
            />
            <Paragraph
              title={title3}
              paragraph={paragraph3}
              maxWidthTitle={"746px"}
              maxWidthParagraph={"740px"}
              fontSize={"40px"}
            />
          </div>
        )}
        {paragraph4 && (
          <Paragraph
            maxWidthTitle={"746px"}
            maxWidthParagraph={"740px"}
            fontSize={"40px"}
            title={title4}
            paragraph={paragraph4}
          />
        )}
      </div>
    </section>
  );
}
