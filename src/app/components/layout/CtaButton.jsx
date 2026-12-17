import { Link } from "@/i18n/nvavigation";
import { montserrat400_600_700 as montserrat } from "@/app/fonts";
import styles from "@/app/styles/layout/cta-button.module.css";

export default function CtaButton({ href, children }) {
  return (
    <Link href={href} className={`${styles.ctaButton} ${montserrat.className}`}>
      <span className={styles.overlayButton} aria-hidden="true" />
      {children}
    </Link>
  );
}
