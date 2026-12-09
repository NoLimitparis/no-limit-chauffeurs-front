import { useTranslations } from "next-intl";
import BookingSelect from "./BookingSelect";

export default function VehicleSelect({ vehicles, value, onChange, disabled }) {
  const t = useTranslations("ContactPage");
  return (
    <BookingSelect
      id="booking-vehicle"
      label={t("label_vehicle_type")}
      placeholder={t("vehicle_placeholder")}
      options={vehicles.map((vehicle) => ({ value: vehicle, label: vehicle }))}
      value={value}
      onChange={onChange}
      disabled={disabled}
      unavailableMessage={t("vehicle_unavailable")}
    />
  );
}
