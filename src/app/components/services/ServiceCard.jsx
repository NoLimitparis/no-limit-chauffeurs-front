import styles from "@/app/styles/services/servicecard.module.css";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default async function ServiceCard({
  icon,
  width,
  height,
  alt,
  title,
  description,
  cta,
  link,
}) {
  const tCards = await getTranslations("Home.ServicesCards");

  return (
    <div className={styles.serviceCard}>
      <div className={styles.titleIconDescription}>
        <Image src={icon && icon} width={width} height={height} alt={alt} />
        <h3 className={noto.className}>{title && title}</h3>
        <p className={montserrat.className}>{description && description}</p>
      </div>
      <div className={styles.cta}>
        <p className={montserrat.className}>{tCards("label_button")}</p>
        <div className={`${styles.buttonCta} ${montserrat.className}`}>
          <div className={styles.buttonCtaOverlay}></div>
          <Link href={link && link}>{cta && cta}</Link>
        </div>
      </div>
    </div>
  );
}
