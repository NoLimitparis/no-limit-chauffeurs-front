import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { privacyJsonLd } from "@/app/lib/structured-data/pages/legal";
import HeroTerms from "@/app/components/terms-and-conditions/HeroTerms";
import LegalNotice from "@/app/components/terms-and-conditions/LegalNotice";
import CookiePolicy from "@/app/components/terms-and-conditions/CookiePolicy";
import styles from "@/app/styles/terms-and-conditions/terms-and-conditions.module.css";
import { getLocale, getTranslations } from "next-intl/server";

export const revalidate = 3600;

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getTranslations("PrivacyPolicy.metadata");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/privacy-policy`, locale) },
  };
}

export default async function Page() {
  const t = await getTranslations("PrivacyPolicy");
  const jsonLd = await privacyJsonLd();
  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <HeroTerms title={t("title")} />
        <section className={styles.TermsAndCondtionsContainer}>
          <LegalNotice variant="privacy" />
          <CookiePolicy />
        </section>
      </main>
    </>
  );
}
