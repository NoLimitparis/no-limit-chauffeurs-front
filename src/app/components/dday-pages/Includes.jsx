import DdayParagraph from "./DdayParagraph";
import { DdayBackground, ResponsiveIcon } from "./ResponsiveArt";
import styles from "./dday.module.css";

export default function Includes({
  desktop, mobile, title, paragraph, travelTitle, travelParagraph,
  infographic = "/dday/e798a.png", mobileInfographic = infographic,
  infinity = "/dday/7dc77.svg", mobileInfinity = "/dday/44898.svg",
  travelTitleWidth = 592,
}) {
  return (
    <section className={styles.includes}>
      <DdayBackground desktop={desktop} mobile={mobile} fade />
      <div className={`${styles.glassCard} ${styles.includesCard}`}>
        <DdayParagraph
          title={title}
          paragraph={paragraph}
          afterSeparator={
            <div className={styles.infographic}>
              <ResponsiveIcon file={infographic} mobileFile={mobileInfographic} />
              <span className={styles.rule} />
            </div>
          }
        />
      </div>
      <div className={styles.glassCard}>
        <DdayParagraph
          title={travelTitle}
          paragraph={travelParagraph}
          titleWidth={travelTitleWidth || undefined}
          beforeTitle={<ResponsiveIcon file={infinity} mobileFile={mobileInfinity} className={styles.infinity} />}
        />
      </div>
    </section>
  );
}
