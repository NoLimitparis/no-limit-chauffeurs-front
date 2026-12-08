import styles from "./complementary-card.module.css";
import Image from "next/image";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import { Link } from "@/i18n/nvavigation";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default function ComplementaryCard({
  image,
  width,
  height,
  alt,
  title,
  paragraph,
  marginTop,
  marginBottom,
  maxWidth,
  button,
  link,
  variant,
}) {
  return (
    <div
      className={`${styles.complementaryContainer} ${variant === "dday" ? styles.dday : ""}`}
      style={{
        marginTop: marginTop && marginTop,
        marginBottom: marginBottom && marginBottom,
        maxWidth: maxWidth && maxWidth,
      }}
    >
      {image && <Image src={image} width={width} height={height} alt={alt} />}
      <h2 className={noto.className}>{title && title}</h2>
      <span className={styles.separator} />
      <p className={montserrat.className}>{paragraph && paragraph}</p>
      {button && variant === "dday" && link ? (
        <Link className={`${styles.cta} ${styles.ddayCta} ${montserrat.className}`} href={link}>
          <span className={styles.overlay} />{button}
        </Link>
      ) : button && (
        <button className={styles.cta}>
          <div className={styles.overlay} />
          {link && (
            <Link className={montserrat.className} href={link}>
              {button}
            </Link>
          )}
        </button>
      )}
    </div>
  );
}
