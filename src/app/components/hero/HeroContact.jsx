import styles from "@/app/styles/hero/hero-contact.module.css";
import ContactForm from "../contactPage/ContactForm";
import { getLocale } from "next-intl/server";
import { getBookingVehicleOptions } from "@/app/lib/fleet/booking-vehicles";

export default async function HeroContact() {
  const locale = await getLocale();
  const vehicles = await getBookingVehicleOptions(locale);
  return (
    <section className={styles.heroContact}>
      <ContactForm vehicles={vehicles} />
    </section>
  );
}
