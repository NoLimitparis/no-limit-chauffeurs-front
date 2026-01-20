"use client";

import styles from "@/app/styles/contactPage/contact-form.module.css";
import { useTranslations } from "next-intl";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Input from "./Input";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

export default function ContactForm() {
  const t = useTranslations("ContactPage");

  return (
    <div className={styles.contactFormContainer}>
      <div className={styles.contactForm}>
        <h1 className={noto.className}>
          <i>{t("title")}</i>
        </h1>
        <form className={styles.form}>
          <Input type={"text"} label={t("label_firstname")} />
          <Input type={"text"} label={t("label_phone")} />
          <Input type={"text"} label={t("label_email")} />
          <Input type={"text"} label={t("label_departure_date")} />
          <Input type={"text"} label={t("label_arrival_location")} />
          <Input type={"text"} label={t("label_train_flight_number")} />
          <Input type={"number"} label={t("label_passengers")} />
          <Input type={"text"} label={t("label_vehicle_type")} />
          <div className={`${styles.textArea} ${montserrat.className}`}>
            <span>{t("label_additional_details")}</span>
            <textarea />
          </div>
          <div className={styles.buttonContainer}>
            <div className={`${styles.buttonSubmit} ${montserrat.className}`}>
              <div className={styles.overlay}></div>
              Send
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
