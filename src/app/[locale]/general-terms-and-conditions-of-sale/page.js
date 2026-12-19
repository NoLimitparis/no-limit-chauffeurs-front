import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import HeroTerms from "@/app/components/terms-and-conditions/HeroTerms";
import { salesTermsJsonLd } from "@/app/lib/structured-data/pages/legal";
import termsEn from "@/app/lib/legal/cgv-v3-en.json";
import termsFr from "@/app/lib/legal/cgv-v3-fr.json";
import cgv from "@/app/lib/legal/cgv-version.json";
import styles from "@/app/styles/terms-and-conditions/sales-terms.module.css";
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
  // French: the original legal text; other locales: the English translation.
  const terms = locale === "fr" ? termsFr : termsEn;
  const jsonLd = await salesTermsJsonLd();
  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <HeroTerms title={terms.title} />
        <article className={`${styles.article} ${montserrat.className}`} lang={locale === "fr" ? "fr" : "en"}>
          <div className={styles.intro}>
            <p>{terms.versionLabel} · {t("translation")}</p>
            <div className={styles.downloads}>
              <a className={styles.download} href={`/legal/${cgv.filename}`} download>{t("download")}</a>
              <a className={styles.download} href={`/legal/${cgv.originalFilename}`} download>{t("download_original")}</a>
            </div>
          </div>
          {terms.sections.map((section) => (
            <section key={section.title} className={styles.section}>
              <h2 className={noto.className}>{section.title}</h2>
              {section.blocks.map((block, i) => <TermsBlock key={i} block={block} />)}
            </section>
          ))}
          <div className={styles.downloads}>
            <a className={styles.download} href={`/legal/${cgv.filename}`} download>{t("download")}</a>
            <a className={styles.download} href={`/legal/${cgv.originalFilename}`} download>{t("download_original")}</a>
          </div>
        </article>
      </main>
    </>
  );
}
