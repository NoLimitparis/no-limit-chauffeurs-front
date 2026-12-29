import styles from "@/app/styles/tripadvisor/tripadvisor-badge.module.css";
import TripadvisorWidget from "@/app/components/tripadvisor/TripadvisorWidget";
import { montserrat400_600 as montserrat } from "@/app/fonts";
import { getLocale, getTranslations } from "next-intl/server";
import { tripadvisorUrl, tripadvisorWidgetHtml } from "@/app/lib/tripadvisor";

// Official Tripadvisor rating (hero of the home, country and city pages, and
// footer). The link is what visitors see until the widget is displayed, or if
// it cannot load.
export default async function TripadvisorBadge({ align = "center" }) {
  const t = await getTranslations("Tripadvisor");
  const locale = await getLocale();

  return (
    <TripadvisorWidget
      key={locale}
      html={tripadvisorWidgetHtml(locale)}
      title={t("link")}
      align={align}
    >
      <a
        className={`${styles.badge} ${montserrat.className}`}
        href={tripadvisorUrl(locale)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("link")}
      </a>
    </TripadvisorWidget>
  );
}
