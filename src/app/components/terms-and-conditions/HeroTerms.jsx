import styles from "@/app/styles/terms-and-conditions/hero-terms.module.css";
import { getTranslations } from "next-intl/server";
import { Noto_Serif_Display, Montserrat } from "next/font/google";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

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
