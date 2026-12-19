import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { termsJsonLd } from "@/app/lib/structured-data/pages/legal";
import HeroTerms from "@/app/components/terms-and-conditions/HeroTerms";
import LegalNotice from "@/app/components/terms-and-conditions/LegalNotice";
import styles from "@/app/styles/terms-and-conditions/terms-and-conditions.module.css";
import { getLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const locale = await getLocale();
  const t = await getTranslations("TermsAndConditions");

  return {
    title: t("metadata.title"),
    description: t("metadata.description"),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/terms-and-conditions`, locale),
    },
  };
};
export default async function TermsAndConditionsPage() {
  const jsonLd = await termsJsonLd();

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <HeroTerms />
        <section className={styles.TermsAndCondtionsContainer}>
          <LegalNotice variant="terms" />
        </section>
      </main>
    </>
  );
}
