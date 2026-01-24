import styles from "@/app/styles/services-page/complementary-card/complementary-card.module.css";
import Image from "next/image";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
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
}) {
  return (
    <div
      className={styles.complementaryContainer}
      style={{
        marginTop: marginTop && marginTop,
        marginBottom: marginBottom && marginBottom,
      }}
    >
      <Image src={image && image} width={width} height={height} alt={alt} />
      <h2 className={noto.className}>{title && title}</h2>
      <span className={styles.separator} />
      <p className={montserrat.className}>{paragraph && paragraph}</p>
    </div>
  );
}
