import { montserrat400 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import Image from "next/image";
import styles from "@/app/styles/arguments/argument.module.css";

export default function Arguement({
  src,
  width,
  height,
  alt,
  htmlContent,
  title,
  sizes,
}) {
  return (
    <div className={styles.argument}>
      <Image src={src} width={width} height={height} alt={alt} sizes={sizes} />
      <div className={styles.title}>
        <h3 className={noto.className}>{title && title}</h3>
      </div>
      <div className={styles.separator}></div>

      <div className={styles.paragraph}>
        <p className={montserrat.className}>{htmlContent && htmlContent}</p>
      </div>
    </div>
  );
}
