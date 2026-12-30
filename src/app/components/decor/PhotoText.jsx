import Image from "next/image";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as serif } from "@/app/fonts";
import styles from "./photo-text.module.css";

// A framed photo beside a title and its text, on a dark section (look designed by Gavin).
export default function PhotoText({ photo = "/landing/saf-chauffeur.webp", title, children }) {
  return (
    <div className={styles.row}>
      <div className={styles.photo} aria-hidden="true">
        <div><Image src={photo} alt="" fill sizes="(max-width: 1100px) 100vw, 560px" /></div>
      </div>
      <div className={styles.copy}>
        <h2 className={serif.className}>{title}</h2>
        <span className={styles.line} aria-hidden="true" />
        <p className={montserrat.className}>{children}</p>
      </div>
    </div>
  );
}
