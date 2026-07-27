import styles from "./complementary.module.css";
import ComplementaryCard from "./ComplementaryCard";

export default function Complementary({
  title1,
  paragraph1,
  image1,
  width1,
  height1,
  alt1,
}) {
  return (
    <section className={styles.complementaryContainer}>
      <ComplementaryCard
        maxWidth={"715px"}
        title={title1}
        paragraph={paragraph1}
        image={image1}
        width={width1}
        height={height1}
        alt={alt1}
      />
    </section>
  );
}
