import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import HeroTerms from "@/app/components/terms-and-conditions/HeroTerms";
import { salesTermsJsonLd } from "@/app/lib/structured-data/pages/legal";
import termsEn from "@/app/lib/legal/cgv-v3-en.json";
import termsFr from "@/app/lib/legal/cgv-v3-fr.json";
import termsIt from "@/app/lib/legal/cgv-v3-it.json";
import termsEs from "@/app/lib/legal/cgv-v3-es.json";
import termsPt from "@/app/lib/legal/cgv-v3-pt.json";
import termsDe from "@/app/lib/legal/cgv-v3-de.json";
import termsNl from "@/app/lib/legal/cgv-v3-nl.json";
import termsRu from "@/app/lib/legal/cgv-v3-ru.json";
import termsZh from "@/app/lib/legal/cgv-v3-zh.json";
import termsKo from "@/app/lib/legal/cgv-v3-ko.json";
import termsJa from "@/app/lib/legal/cgv-v3-ja.json";
import termsTr from "@/app/lib/legal/cgv-v3-tr.json";
import termsAr from "@/app/lib/legal/cgv-v3-ar.json";
import { cgvDownloads } from "@/app/lib/legal/cgvDownloads";
import styles from "@/app/styles/terms-and-conditions/sales-terms.module.css";
import { isRtl } from "@/i18n/routing";
import { getLocale, getTranslations } from "next-intl/server";
import { montserrat400_700 as montserrat, notoSerifDisplay600Italic as noto } from "@/app/fonts";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("SalesTerms.metadata");
  const locale = await getLocale();
  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/general-terms-and-conditions-of-sale`, locale),
    },
  };
}

function TermsBlock({ block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if (block.list) return <ul>{block.list.map((item) => <li key={item}>{item}</li>)}</ul>;
  return (
    <div className={styles.tableWrapper}>
      <table className={block.headers.length >= 5 ? styles.wideTable : undefined}>
        <thead><tr>{block.headers.map((value) => <th key={value} scope="col">{value}</th>)}</tr></thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row.join("|")}>{row.map((value, i) => <td key={i}>{value}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function SalesTermsPage() {
  const t = await getTranslations("SalesTerms");
  const locale = await getLocale();
  // French: the original legal text. Translated locales (Italian, Spanish…) show their own translation
  // of the French text; any other locale shows the English translation.
  const byLocale = { fr: termsFr, it: termsIt, es: termsEs, pt: termsPt, de: termsDe, nl: termsNl, ru: termsRu, zh: termsZh, ko: termsKo, ja: termsJa, tr: termsTr, ar: termsAr };
  const terms = byLocale[locale] || termsEn;
  const textLang = byLocale[locale] ? locale : "en";
  const [first, second] = cgvDownloads(locale);
  const jsonLd = await salesTermsJsonLd();
  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <HeroTerms title={terms.title} />
        <article className={`${styles.article} ${montserrat.className}`} lang={textLang} dir={isRtl(textLang) ? "rtl" : "ltr"}>
          <div className={styles.intro}>
            <p>{terms.versionLabel} · {t("translation")}</p>
            <div className={styles.downloads}>
              <a className={styles.download} href={`/legal/${first}`} download>{t("download")}</a>
              <a className={styles.download} href={`/legal/${second}`} download>{t("download_original")}</a>
            </div>
          </div>
          {terms.sections.map((section) => (
            <section key={section.title} className={styles.section}>
              <h2 className={noto.className}>{section.title}</h2>
              {section.blocks.map((block, i) => <TermsBlock key={i} block={block} />)}
            </section>
          ))}
          <div className={styles.downloads}>
            <a className={styles.download} href={`/legal/${first}`} download>{t("download")}</a>
            <a className={styles.download} href={`/legal/${second}`} download>{t("download_original")}</a>
          </div>
        </article>
      </main>
    </>
  );
}
