import Image from "next/image";
import styles from "./airports.module.css";

// The offset outline is an SVG exported from the airport Figma frames.
export default function AirportPhoto({ src, portrait = false, dark = false }) {
  const border = portrait ? "portrait-border" : dark ? "dark-border" : "light-border";
  return (
    <div className={`${styles.photo} ${portrait ? styles.portrait : ""}`}>
      <Image
        src={`/airports/${border}.svg`}
        alt=""
        fill
        sizes="470px"
        className={styles.photoBorder}
      />
      <div className={styles.photoCrop}>
        <Image src={src} alt="" fill sizes="(max-width: 768px) 90vw, 458px" />
      </div>
    </div>
  );
}
