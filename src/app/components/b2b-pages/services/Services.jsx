import Paragraph from "../reusable/paragraph/Paragraph";
import styles from "./services.module.css";

export default function Services({ title1, paragraph1, title2, paragraph2 }) {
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
    </section>
  );
}
