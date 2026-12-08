import DdayParagraph from "./DdayParagraph";
import { DdayPhoto, DdayWave } from "./ResponsiveArt";
import styles from "./dday.module.css";

export default function Safety({
  desktop, mobile, border, mobileBorder, wave, mobileWave, title, paragraph, titleWidth = 592,
}) {
  return (
    <section className={styles.safety}>
      <DdayWave desktop={wave} mobile={mobileWave} />
      <div className={styles.splitInner}>
        <DdayPhoto desktop={desktop} mobile={mobile} border={border} mobileBorder={mobileBorder} />
        <DdayParagraph
          title={title}
          paragraph={paragraph}
          titleWidth={titleWidth || undefined}
          titleSize={40}
          italic={false}
          align="left"
          className={styles.splitCopy}
        />
      </div>
    </section>
  );
}
