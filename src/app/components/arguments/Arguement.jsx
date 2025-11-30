import { Montserrat, Tinos } from "next/font/google";
import Image from "next/image";
import styles from "@/app/styles/arguments/argument.module.css";

const tinos = Tinos({
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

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
        <h3 className={tinos.className}>{title && title}</h3>
      </div>
      <div className={styles.separator}></div>

      <div className={styles.paragraph}>
        <p
          className={montserrat.className}
          dangerouslySetInnerHTML={{
            __html: htmlContent,
          }}
        />
      </div>
    </div>
  );
}
