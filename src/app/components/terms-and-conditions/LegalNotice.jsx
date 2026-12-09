import styles from "@/app/styles/terms-and-conditions/legal-notice.module.css";
import { getTranslations } from "next-intl/server";
import { Montserrat, Noto_Serif_Display } from "next/font/google";
import { Link } from "@/i18n/nvavigation";

const noto = Noto_Serif_Display({ subsets: ["latin"], weight: ["600"], style: ["italic"], preload: false });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "700"], preload: false });

function Section({ title, children }) {
  return (
    <section className={`${styles.section} ${montserrat.className}`}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default async function LegalNotice({ variant = "legal" }) {
  const t = await getTranslations("TermsAndConditions.LegalNotice");
  const rich = (key) => t.rich(key, { br: () => <br /> });
  return (
    <div className={styles.LegalNoticeContainer}>
      <h2 className={noto.className}>{t(`headings.${variant}`)}</h2>
      <div className={styles.LegalNotice}>
        {variant === "legal" && (
          <>
            <Section title={t("Publisher.title")}>
              <ul>
                {["li2", "li3", "li4", "li5", "li6", "li7", "li8", "li9", "li10", "li11", "li13", "vtc"].map((key) => (
                  <li key={key}>{t(`Publisher.${key}`)}</li>
                ))}
                <li>{t.rich("Publisher.li14", { strong: (chunks) => <strong>{chunks}</strong> })}</li>
              </ul>
            </Section>
            <span className={styles.separator} />
            <Section title={t("Hosting.title")}>
              <p>{t("Hosting.paragraph")}</p>
              <p>{t("Hosting.backend")}</p>
              <p>
                <a href="https://strapi.io/contact" target="_blank" rel="noopener noreferrer">{t("Hosting.backend_contact")}</a>
              </p>
            </Section>
          </>
        )}

        {variant === "terms" && (
          <>
            <Section title={t("WebsitePurpose.title")}><p>{t("WebsitePurpose.paragraph")}</p></Section>
            <span className={styles.separator} />
            <Section title={t("IntellectualProperty.title")}><p>{t("IntellectualProperty.paragraph")}</p></Section>
            <span className={styles.separator} />
            <Section title={t("ExternalLinks.title")}><p>{t("ExternalLinks.paragraph")}</p></Section>
            <span className={styles.separator} />
            <Section title={t("Liability.title")}><p>{t("Liability.paragraph")}</p></Section>
            <p className={montserrat.className}>
              <Link href="/legal-notice">{t("headings.legal")}</Link> · <Link href="/privacy-policy">{t("headings.privacy")}</Link>
            </p>
          </>
        )}

        {variant === "privacy" && (
          <>
            <Section title={t("PersonalData.title")}>
              <p>{rich("PersonalData.subtitle")}</p>
              <p>{rich("PersonalData.title_list")}</p>
              <ul>
                {["li1", "li2", "li3", "li4", "li5"].map((key) => <li key={key}>{t(`PersonalData.${key}`)}</li>)}
              </ul>
              <p>{rich("PersonalData.end")}</p>
            </Section>
            <span className={styles.separator} />
            <Section title={t("DataController.title")}><p>{t("DataController.paragraph")}</p></Section>
            <span className={styles.separator} />
            <Section title={t("Compliance.title")}><p>{rich("Compliance.paragraph")}</p></Section>
            <span className={styles.separator} />
            <Section title={t("Cookies.title")}>
              <p>{rich("Cookies.title_list")}</p>
              <ul>{["li1", "li2", "li3"].map((key) => <li key={key}>{t(`Cookies.${key}`)}</li>)}</ul>
              <p>{rich("Cookies.end")}</p>
            </Section>
          </>
        )}
      </div>
    </div>
  );
}
