import { Link } from "@/i18n/nvavigation";
import styles from "./hero.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  preload: false,
});

export default function Hero({ background, title, paragraph, cta, beforeCta, variant, backgroundContent, fullHeight }) {
  const isDday = variant === "dday";
  return (
    <section
      style={backgroundContent ? undefined : {
        background: `linear-gradient(
      0deg,
      #000000 25.15%,
      rgba(102, 102, 102, 0) 78.3%
    ), url("${background}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className={`${styles.heroContainer} ${isDday ? styles.dday : ""} ${fullHeight ? styles.fullHeight : ""}`}
    >
      {backgroundContent}
      <div className={`${styles.heroTitle} ${montserrat.className}`}>
        <div className={styles.title}>
          <h1 className={noto.className}>{title}</h1>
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
