import Image from "next/image";
import { Link } from "@/i18n/nvavigation";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import heroStyles from "@/app/components/b2b-pages/hero/hero.module.css";
import styles from "./tours.module.css";

const noto = Noto_Serif_Display({ subsets: ["latin"], weight: ["400"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "600", "700"], preload: false });

// Keep the white pill and offset outline from the site's existing hero CTA.
export function TourLink({ href, children, anchor = false }) {
  return (
    <div className={`${heroStyles.button} ${styles.linkButton} ${montserrat.className}`}>
      <span className={heroStyles.overlayButton} aria-hidden="true" />
      {anchor ? <a href={href}>{children}</a> : <Link href={href}>{children}</Link>}
    </div>
  );
}

export default function TourCard({ title, paragraph, cta, image, href }) {
  return (
    <article className={`${styles.card} ${montserrat.className}`}>
      <Link href={href} className={styles.cardImage}>
        <Image src={image} alt="" fill sizes="(max-width: 720px) 94vw, (max-width: 1400px) 46vw, 641px" />
        <h3 className={noto.className}>{title}</h3>
      </Link>
      <span className={styles.separator} aria-hidden="true" />
      <p>{paragraph}</p>
      <TourLink href={href}>{cta}</TourLink>
    </article>
  );
}
