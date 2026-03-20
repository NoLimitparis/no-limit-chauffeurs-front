import { Montserrat, Noto_Serif_Display } from "next/font/google";
import styles from "@/app/styles/terms-and-conditions/cookie-policy.module.css";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/nvavigation";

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

export default async function CookiePolicy() {
  const t = await getTranslations("TermsAndConditions.CookiePolicy");

  return (
    <div className={styles.CookiePolicyContainer}>
      <h2 className={noto.className}>{t("title")}</h2>
      <p className={montserrat.className}>{t("subtitle")}</p>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("Introduction.title")}</h3>
        <p>{t("Introduction.paragraph")}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("WhatIsCookie.title")}</h3>
        <p>{t("WhatIsCookie.paragraph")}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("WhatIsScript.title")}</h3>
        <p>{t("WhatIsScript.paragraph")}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("WhatIsWebBeacon.title")}</h3>
        <p>{t("WhatIsWebBeacon.paragraph")}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("Cookies.principal_title")}</h3>
        <div className={styles.subSectionsContainer}>
          <div className={styles.subSection}>
            <h4>{t("Cookies.subtitle1")}</h4>
            <p>{t("Cookies.paragraph1")}</p>
          </div>
          <div className={styles.subSection}>
            <h4>{t("Cookies.subtitle2")}</h4>
            <p>{t("Cookies.paragraph2")}</p>
          </div>
          <div className={styles.subSection}>
            <h4>{t("Cookies.subtitle3")}</h4>
            <p>{t("Cookies.paragraph3")}</p>
          </div>
        </div>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("CookiesPlaced.title")}</h3>
        <p>{t.rich("CookiesPlaced.paragraph", { br: () => <br /> })}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("Consent.title")}</h3>
        <p>{t("Consent.paragraph")}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("Rights.title")}</h3>
        <p>{t("Rights.subtitle")}</p>
        <ul>
          <li>
            {t.rich("Rights.li1", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </li>
          <li>
            {t.rich("Rights.li2", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </li>
          <li>
            {t.rich("Rights.li3", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </li>
          <li>
            {t.rich("Rights.li4", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </li>
          <li>
            {t.rich("Rights.li5", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </li>
          <li>
            {t.rich("Rights.li6", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </li>
        </ul>
        <p>{t("Rights.paragraph")}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("EnablingDisabling.title")}</h3>
        <p>{t.rich("EnablingDisabling.paragraph", { br: () => <br /> })}</p>
      </div>
      <div className={`${styles.section} ${montserrat.className}`}>
        <h3>{t("ContactDetails.title")}</h3>
        <p>
          {t.rich("ContactDetails.paragraph", {
            br: () => <br />,
            link1: (chunks) => <Link href={"/"}>{chunks}</Link>,
            link2: (chunks) => (
              <Link href={"mailto:contact@nls.cab"}>{chunks}</Link>
            ),
            link3: (chunks) => <Link href={"tel:+33668365418"}>{chunks}</Link>,
          })}
        </p>
      </div>
    </div>
  );
}
