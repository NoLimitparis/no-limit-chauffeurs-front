import { Montserrat } from "next/font/google";
import styles from "@/app/styles/contactPage/input.module.css";
import { useTranslations } from "next-intl";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default function VehicleSelect({ vehicles, value, onChange, disabled }) {
  const t = useTranslations("ContactPage");
  const unavailable = vehicles.length === 0;
  return (
    <div className={`${styles.inputContainer} ${montserrat.className}`}>
      <label htmlFor="booking-vehicle">{t("label_vehicle_type")}</label>
      <select
        id="booking-vehicle"
        className={styles.vehicleSelect}
        value={value}
        onChange={onChange}
        required
        disabled={disabled || unavailable}
        aria-describedby={unavailable ? "booking-vehicle-unavailable" : undefined}
      >
        <option value="" disabled>{t("vehicle_placeholder")}</option>
        {vehicles.map((vehicle) => (
          <option key={vehicle} value={vehicle}>{vehicle}</option>
        ))}
      </select>
      {unavailable && <p id="booking-vehicle-unavailable" className={styles.vehicleUnavailable} role="status">{t("vehicle_unavailable")}</p>}
    </div>
  );
}
