import { Link } from "@/i18n/nvavigation";
import styles from "./hero.module.css";

export default function Hero({ background, title, paragraph, cta, beforeCta }) {
  return (
    <section
      style={{
        background: `linear-gradient(
      0deg,
      #000000 25.15%,
      rgba(102, 102, 102, 0) 78.3%
    ), url("${background}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className={styles.heroContainer}
    >
      <div className={styles.heroTitle}>
        <div className={styles.title}>
          <h1>{title}</h1>
        </div>
        <span className={styles.separator} />
        <p className={styles.paragraph}>{paragraph}</p>
        <span className={styles.separator} />
        <div className={styles.cta}>
          <p>{beforeCta}</p>
          <div className={styles.button}>
            <span className={styles.overlayButton} />
            <Link href={"/contact"}>{cta}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
