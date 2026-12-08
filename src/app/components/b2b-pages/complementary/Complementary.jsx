import styles from "./complementary.module.css";
import ComplementaryCard from "./ComplementaryCard";

export default function Complementary({
  title1,
  paragraph1,
  image1,
  width1,
  height1,
  alt1,
  title2,
  paragraph2,
  image2,
  width2,
  height2,
  alt2,
  button,
  link,
  variant,
}) {
  return (
    <section className={`${styles.complementaryContainer} ${variant === "dday" ? styles.dday : ""}`}>
      <ComplementaryCard
        variant={variant}
        maxWidth={"715px"}
        title={title1}
        paragraph={paragraph1}
        image={image1}
        width={width1}
        height={height1}
        alt={alt1}
      />
      <ComplementaryCard
        variant={variant}
        maxWidth={"715px"}
        title={title2}
        paragraph={paragraph2}
        image={image2}
        width={width2}
        height={height2}
        alt={alt2}
        button={button}
        link={link}
      />
    </section>
  );
}
