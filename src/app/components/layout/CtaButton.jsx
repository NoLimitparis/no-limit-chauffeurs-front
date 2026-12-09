import { Link } from "@/i18n/nvavigation";
import { Montserrat } from "next/font/google";
import styles from "@/app/styles/layout/cta-button.module.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  preload: false,
});

export default function CtaButton({ href, children }) {
  return (
    <Link href={href} className={`${styles.ctaButton} ${montserrat.className}`}>
      <span className={styles.overlayButton} aria-hidden="true" />
      {children}
    </Link>
  );
}
