"use client";

import DatePicker from "react-datepicker";
import styles from "@/app/styles/contactPage/date-input.module.css";
import { Montserrat } from "next/font/google";
import "react-datepicker/dist/react-datepicker.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default function DateInput({ label, selected, onChange }) {
  return (
    <div className={`${montserrat.className} ${styles.dateInputContainer}`}>
      <span>{label && label}</span>
      <DatePicker
        className={styles.input}
        selected={selected}
        onChange={onChange}
        minDate={new Date()}
        dateFormat={"dd/MM/yyyy"}
      />
    </div>
  );
}
