import styles from "@/app/styles/services-page/hero/hero.module.css";
import { notoSerifDisplay700Italic as noto } from "@/app/fonts";

export default function Hero({ title, background, variant }) {
  return (
    <section
      style={
        background && {
          background: `linear-gradient(0deg,#000 ${variant === "airport" ? "7.7%" : "0"},transparent 42.3%), url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      }
      className={`${styles.heroContainer} ${variant === "airport" ? styles.airport : ""}`}
    >
      <div className={styles.heroTitle}>
        <h1 className={noto.className}>{title && title}</h1>
      </div>
    </section>
  );
}
