import styles from "@/app/styles/contactPage/input.module.css";
import { montserrat400 as montserrat } from "@/app/fonts";

export default function Input({
  label,
  value,
  onChange,
  type,
  min,
  max,
  required,
}) {
  return (
    <div className={`${styles.inputContainer} ${montserrat.className}`}>
      <span>{label && label}</span>
      <input
        min={min}
        max={max}
        required={required}
        type={type}
        value={value}
        onChange={onChange}
      ></input>
    </div>
  );
}
