import styles from "@/app/styles/tripadvisor/tripadvisor-badge.module.css";
import { montserrat400_600 as montserrat } from "@/app/fonts";
import { getLocale, getTranslations } from "next-intl/server";
import { RATING, REVIEW_COUNT, tripadvisorUrl } from "@/app/lib/tripadvisor";

// Rating pill linking to the Tripadvisor listing (hero of the home, country
// and city pages, and footer).
export default async function TripadvisorBadge() {
  const t = await getTranslations("Tripadvisor");
  const locale = await getLocale();

  return (
    <a
      className={`${styles.badge} ${montserrat.className}`}
      href={tripadvisorUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.stars} aria-hidden="true">
        ★★★★★
        <span
          className={styles.filled}
          style={{ width: `${(RATING / 5) * 100}%` }}
        >
          ★★★★★
        </span>
      </span>
      <strong>{t("rating", { rating: RATING })}</strong>
      <span className={styles.reviews}>{t("reviews", { count: REVIEW_COUNT })}</span>
    </a>
  );
}
