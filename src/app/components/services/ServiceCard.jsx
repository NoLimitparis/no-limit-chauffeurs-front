import styles from "@/app/styles/services/servicecard.module.css";
import { Tinos, Montserrat } from "next/font/google";
import Image from "next/image";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default async function ServiceCard({
  icon,
  width,
  height,
  alt,
  title,
  description,
}) {
  return (
    <div className={styles.serviceCard}>
      <div className={styles.titleIconDescription}>
        <Image src={icon && icon} width={width} height={height} alt={alt} />
        <h3 className={tinos.className}>{title && title}</h3>
        <p className={montserrat.className}>{description && description}</p>
      </div>
      <div className={styles.cta}>
        <p></p>
      </div>
    </div>
  );
}
