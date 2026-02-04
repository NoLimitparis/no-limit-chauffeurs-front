import CookiePolicy from "@/app/components/terms-and-conditions/CookiePolicy";
import HeroTerms from "@/app/components/terms-and-conditions/HeroTerms";
import LegalNotice from "@/app/components/terms-and-conditions/LegalNotice";
import styles from "@/app/styles/terms-and-conditions/terms-and-conditions.module.css";

export default function TermsAndConditionsPage() {
  return (
    <main>
      <HeroTerms />
      <section className={styles.TermsAndCondtionsContainer}>
        <CookiePolicy />
        <LegalNotice />
      </section>
    </main>
  );
}
