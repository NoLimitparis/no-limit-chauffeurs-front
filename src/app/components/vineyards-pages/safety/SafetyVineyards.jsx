import { montserrat400_700 as montserrat, notoSerifDisplay600Italic as noto } from "@/app/fonts";
import styles from "./safety-vineyards.module.css";
import Paragraph from "../../b2b-pages/reusable/paragraph/Paragraph";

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
