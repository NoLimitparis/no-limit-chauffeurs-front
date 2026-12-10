import styles from "@/app/styles/pricing/pricing-downloads.module.css";
import { getTranslations } from "next-intl/server";

// Downloadable rate cards (PDF). Replace the files in /public/pricing when rates change.
const RATE_CARDS = [
  { key: "full", href: "/pricing/no-limit-chauffeur-rate-card.pdf" },
  { key: "alps", href: "/pricing/no-limit-chauffeur-rate-card-alps-winter.pdf" },
];

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1.5v9M4 7l4 4 4-4M2 14.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function PricingDownloads({ variant = "hero" }) {
  const t = await getTranslations("PricingPage.Downloads");

  return (
    <div className={`${styles.downloads} ${variant === "quote" ? styles.quote : ""}`}>
      {variant === "quote" && <p className={styles.label}>{t("label")}</p>}
      <div className={styles.buttons}>
        {RATE_CARDS.map(({ key, href }, i) => (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener"
            className={`${styles.button} ${i === 0 ? styles.primary : ""}`}
          >
            <DownloadIcon />
            <span>
              {t(`${key}_title`)}
              <small>{t("format")}</small>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
