import { Montserrat } from "next/font/google";
import styles from "@/app/styles/contactPage/input.module.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default function BookingSelect({ id, label, placeholder, options, value, onChange, disabled, unavailableMessage }) {
  const unavailable = options.length === 0;
  return (
    <div className={`${styles.inputContainer} ${montserrat.className}`}>
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        className={styles.vehicleSelect}
        value={value}
        onChange={onChange}
        required
        disabled={disabled || unavailable}
        aria-describedby={unavailable && unavailableMessage ? `${id}-unavailable` : undefined}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      {unavailable && unavailableMessage && <p id={`${id}-unavailable`} className={styles.vehicleUnavailable} role="status">{unavailableMessage}</p>}
    </div>
  );
}
