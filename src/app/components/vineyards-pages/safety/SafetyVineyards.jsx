import { Noto_Serif_Display, Montserrat } from "next/font/google";
import styles from "./safety-vineyards.module.css";
import Paragraph from "../../b2b-pages/reusable/paragraph/Paragraph";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default function SafetyPro({
  firstTitle,
  firstParagraph,
  secondParagraph,
  secondTitle,
  thirdParagraph,
  thirdTitle,
}) {
  return (
    <section className={styles.safetyServiceContainer}>
      <div className={styles.safetyParagraphContainer}>
        <Paragraph title={firstTitle} paragraph={firstParagraph} />
        <Paragraph title={secondTitle} paragraph={secondParagraph} />
      </div>
      <div className={styles.secondParagraph}>
        <Paragraph
          maxWidthParagraph={"740px"}
          maxWidthTitle={"592px"}
          paragraph={thirdParagraph}
          title={thirdTitle}
        />
      </div>
    </section>
  );
}
