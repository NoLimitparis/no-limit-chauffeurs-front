"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import DatePicker from "react-datepicker";
import styles from "@/app/styles/contactPage/date-input.module.css";
import { montserrat400 as montserrat } from "@/app/fonts";
import "react-datepicker/dist/react-datepicker.css";

// Months and days of the calendar in the language of the page; only that language is downloaded.
// A new language = add its date-fns file here (English is built in).
const CALENDAR_LOCALES = {
  en: () => import("date-fns/locale/en-GB"),
  "en-in": () => import("date-fns/locale/en-IN"),
  fr: () => import("date-fns/locale/fr"),
  it: () => import("date-fns/locale/it"),
  es: () => import("date-fns/locale/es"),
  pt: () => import("date-fns/locale/pt-BR"),
  de: () => import("date-fns/locale/de"),
  nl: () => import("date-fns/locale/nl"),
  ru: () => import("date-fns/locale/ru"),
  zh: () => import("date-fns/locale/zh-CN"),
  ko: () => import("date-fns/locale/ko"),
  ja: () => import("date-fns/locale/ja"),
  tr: () => import("date-fns/locale/tr"),
  ar: () => import("date-fns/locale/ar-SA"), // Gulf month names (يناير، فبراير…).
};

export default function DateInput({ label, selected, onChange }) {
  const locale = useLocale();
  const [calendarLocale, setCalendarLocale] = useState();

  useEffect(() => {
    let current = true;
    CALENDAR_LOCALES[locale]?.()
      .then((file) => current && setCalendarLocale(file.default))
      .catch(() => {}); // Without the file the calendar stays in English, still usable.
    return () => {
      current = false;
    };
  }, [locale]);

  return (
    <div className={`${montserrat.className} ${styles.dateInputContainer}`}>
      <span>{label && label}</span>
      <DatePicker
        className={styles.input}
        selected={selected}
        onChange={onChange}
        minDate={new Date()}
        locale={calendarLocale}
        portalId="booking-calendar"
        popperClassName={styles.calendar}
        dateFormat={"dd/MM/yyyy"}
      />
    </div>
  );
}
