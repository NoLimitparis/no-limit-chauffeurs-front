import styles from "@/app/styles/professionnals/professionnal-service-card.module.css";
import { montserrat400_700 as montserrat, notoSerifDisplay400 as noto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";

export default async function ProfessionnalServiceCard({
  background,
  title,
  paragraph,
  label,
  textButton,
  link,
}) {
  return (
    <div
      className={styles.professionnalServiceCard}
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(255, 255, 255, 0) 13.41%, #FFFFFF 47.15%), url(${background})`,
      }}
    >
      <div className={styles.textContainer}>
        <h3 className={noto.className}>{title && title}</h3>
        <p className={montserrat.className}>{paragraph && paragraph}</p>
        <div className={styles.buttonLabel}>
          <i className={montserrat.className}>{label && label}</i>
          <div className={styles.button}>
            <div className={styles.overlay}></div>
            <Link className={montserrat.className} href={link && link}>
              {textButton && textButton}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
