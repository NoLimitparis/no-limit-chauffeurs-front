import Paragraph from "../reusable/paragraph/Paragraph";
import styles from "./services.module.css";
import { Noto_Serif_Display } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

export default function Services({
  title1,
  paragraph1,
  title2,
  paragraph2,
  titleHow,
  howTitle1,
  howParagraph1,
  howTitle2,
  howParagraph2,
  howTitle3,
  howParagraph3,
}) {
  return (
    <section className={styles.servicesContainer}>
      <div className={styles.whatContainer}>
        <Paragraph
          title={title1}
          fontStyle={"italic"}
          fontSize={"45px"}
          paragraph={paragraph1}
        />
        <Paragraph
          title={title2}
          fontSize={"40px"}
          paragraph={paragraph2}
          maxWidthTitle={"592px"}
        />
      </div>
      <div className={styles.howContainer}>
        <h2 className={noto.className}>{titleHow}</h2>
        <span className={styles.separator} />
        <div className={styles.howParagraphs}>
          <Paragraph
            maxWidthTitle={"450px"}
            maxWidthParagraph={"520px"}
            fontSize={"40px"}
            title={howTitle1}
            paragraph={howParagraph1}
          />
          <Paragraph
            maxWidthTitle={"450px"}
            maxWidthParagraph={"520px"}
            fontSize={"40px"}
            title={howTitle2}
            paragraph={howParagraph2}
          />
          <Paragraph
            maxWidthTitle={"450px"}
            maxWidthParagraph={"520px"}
            fontSize={"40px"}
            title={howTitle3}
            paragraph={howParagraph3}
          />
        </div>
      </div>
    </section>
  );
}
