import styles from "@/app/styles/hero/hero-contact.module.css";
import ContactForm from "../contactPage/ContactForm";

export default function HeroContact() {
  return (
    <section className={styles.heroContact}>
      <ContactForm />
    </section>
  );
}
