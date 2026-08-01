import Argument from "../../services-page/Argument";
import styles from "./faq.module.css";
import { Noto_Serif_Display } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600", "400"],
  style: ["italic", "normal"],
});

export default function Faq({
  title,
  question1,
  question2,
  question3,
  question4,
  question5,
  question6,
  response1,
  response2,
  response3,
  response4,
  response5,
  response6,
}) {
  return (
    <section className={styles.faqContainer}>
      <h2 className={noto.className}>{title}</h2>
      <span className={styles.separator} />
      <div className={styles.faq}>
        <Argument maxWidth={"580px"} title={question1} paragraph={response1} />
        <Argument maxWidth={"580px"} title={question2} paragraph={response2} />
        <Argument maxWidth={"580px"} title={question3} paragraph={response3} />
        <Argument maxWidth={"580px"} title={question4} paragraph={response4} />
        {question5 && (
          <Argument
            maxWidth={"580px"}
            title={question5}
            paragraph={response5}
          />
        )}
        {question6 && (
          <Argument
            maxWidth={"580px"}
            title={question6}
            paragraph={response6}
          />
        )}
      </div>
    </section>
  );
}
