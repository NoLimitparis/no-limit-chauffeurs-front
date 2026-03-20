import styles from "@/app/styles/terms-and-conditions/legal-notice.module.css";
import { getTranslations } from "next-intl/server";
import { Montserrat, Noto_Serif_Display } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
  preload: false,
});

export default async function LegalNotice() {
  const t = await getTranslations("TermsAndConditions.LegalNotice");

  return (
    <div className={styles.LegalNoticeContainer}>
      <h2 className={noto.className}>{t("title")}</h2>
      <div className={styles.LegalNotice}>
        <div className={styles.sectionList}>
          <h3 className={montserrat.className}>{t("Publisher.title")}</h3>
          <ul className={montserrat.className}>
            <li>{t("Publisher.li1")}</li>
            <li>
              <strong>{t("Publisher.li2")}</strong>
            </li>
            <li>{t("Publisher.li3")}</li>
            <li>{t("Publisher.li4")}</li>
            <li>{t("Publisher.li5")}</li>
            <li>{t("Publisher.li6")}</li>
            <li>{t("Publisher.li7")}</li>
            <li>{t("Publisher.li8")}</li>
            <li>{t("Publisher.li9")}</li>
            <li>{t("Publisher.li10")}</li>
            <li>{t("Publisher.li11")}</li>
            <li>{t("Publisher.li12")}</li>
            <li>{t("Publisher.li13")}</li>
            <li>
              {t.rich("Publisher.li14", {
                strong: (chunks) => <strong>{chunks}</strong>,
              })}
            </li>
          </ul>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("Hosting.title")}</h3>
          <p>{t("Hosting.paragraph")}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("WebsitePurpose.title")}</h3>
          <p>{t("WebsitePurpose.paragraph")}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("IntellectualProperty.title")}</h3>
          <p>{t("IntellectualProperty.paragraph")}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("PersonalData.title")}</h3>
          <p>{t.rich("PersonalData.subtitle", { br: () => <br /> })}</p>
          <p>{t.rich("PersonalData.title_list", { br: () => <br /> })}</p>
          <ul>
            <li>{t("PersonalData.li1")}</li>
            <li>{t("PersonalData.li2")}</li>
            <li>{t("PersonalData.li3")}</li>
            <li>{t("PersonalData.li4")}</li>
          </ul>
          <p>{t.rich("PersonalData.end", { br: () => <br /> })}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("DataController.title")}</h3>
          <p>{t("DataController.paragraph")}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("Compliance.title")}</h3>
          <p>{t.rich("Compliance.paragraph", { br: () => <br /> })}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("Cookies.title")}</h3>
          <p>{t.rich("Cookies.title_list", { br: () => <br /> })}</p>
          <ul>
            <li>{t("Cookies.li1")}</li>
            <li>{t("Cookies.li2")}</li>
            <li>{t("Cookies.li3")}</li>
          </ul>
          <p>{t.rich("Cookies.end", { br: () => <br /> })}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("ExternalLinks.title")}</h3>
          <p>{t.rich("ExternalLinks.paragraph")}</p>
        </div>
        <span className={styles.separator}></span>
        <div className={`${styles.section} ${montserrat.className}`}>
          <h3>{t("Liability.title")}</h3>
          <p>{t.rich("Liability.paragraph")}</p>
        </div>
      </div>
    </div>
  );
}
