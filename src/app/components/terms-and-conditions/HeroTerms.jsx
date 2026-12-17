import styles from "@/app/styles/terms-and-conditions/hero-terms.module.css";
import { getTranslations } from "next-intl/server";
import { notoSerifDisplay600Italic as noto, montserrat400 as montserrat } from "@/app/fonts";

export default async function HeroTerms({ title }) {
  const t = await getTranslations("TermsAndConditions.Hero");

  return (
    <div className={styles.hero}>
      <div className={styles.title}>
        <h1 className={noto.className}>{title ?? t("title")}</h1>
      </div>
    </div>
  );
}
