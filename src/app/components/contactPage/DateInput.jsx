"use client";

import DatePicker from "react-datepicker";
import styles from "@/app/styles/contactPage/date-input.module.css";
import { montserrat400 as montserrat } from "@/app/fonts";
import "react-datepicker/dist/react-datepicker.css";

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
