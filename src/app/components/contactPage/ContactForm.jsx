"use client";

import styles from "@/app/styles/contactPage/contact-form.module.css";
import { useTranslations } from "next-intl";
import { Noto_Serif_Display, Montserrat } from "next/font/google";
import Input from "./Input";
import DateInput from "./DateInput";
import { useState } from "react";
import { usePopUp } from "@/app/contexts/FormPopUpContext";
import PhoneInput from "./PhoneInput";
import { startOfDay, format } from "date-fns";

const noto = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["700"],
  preload: false,
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default function ContactForm() {
  const t = useTranslations("ContactPage");
  const { setIsOpenPopUp, isOpenPopUp } = usePopUp();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dial, setDial] = useState("");
  const [mail, setMail] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [arrivalLocation, setArrivalLocation] = useState("");
  const [trainNumber, setTrainNumber] = useState("");
  const [numberOfPassengers, setNumberOfPassengers] = useState(1);
  const [vehicleType, setVehicleType] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const strapiUrl =
      process.env.NEXT_PUBLIC_API_URL ??
      "https://wise-treasure-6a6758646d.strapiapp.com";

    if (!selectedDate) {
      setError(t("Errors.required_date"));
      setLoading(false);
    } else {
      try {
        const payload = {
          prenom: name,
          telephone: dial + phone,
          email: mail,
          date_depart: selectedDate ? format(selectedDate, "yyyy-MM-dd") : null,
          lieu_arrivee: arrivalLocation,
          numero_train_vol: trainNumber,
          nombre_passagers: Number(numberOfPassengers),
          modele_vehicule: vehicleType,
          details,
        };

        const res = await fetch(`${strapiUrl}/api/messages`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data: payload }),
        });

        if (!res.ok) {
          throw new Error("Erreur lors de l’envoi");
        }

        setName("");
        setPhone("");
        setMail("");
        setSelectedDate(null);
        setArrivalLocation("");
        setTrainNumber("");
        setNumberOfPassengers(1);
        setVehicleType("");
        setDetails("");
      } catch (error) {
        console.error("Submit error:", error);
      } finally {
        setLoading(false);
        setIsOpenPopUp(true);
        error && setError(null);
      }
    }
  };

  return (
    <div className={styles.contactFormContainer}>
      <div className={styles.contactForm}>
        <h1 className={noto.className}>
          <i>{t("title")}</i>
        </h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type={"text"}
            label={t("label_firstname")}
            required
          />
          <PhoneInput
            dial={dial}
            phone={phone}
            setDial={setDial}
            setPhone={setPhone}
            label={t("label_phone")}
          />
          <Input
            value={mail}
            onChange={(e) => setMail(e.target.value)}
            type={"email"}
            label={t("label_email")}
            required
          />
          <DateInput
            selected={selectedDate}
            onChange={(date) => setSelectedDate(startOfDay(date))}
            label={t("label_departure_date")}
          />
          <Input
            value={arrivalLocation}
            onChange={(e) => setArrivalLocation(e.target.value)}
            type={"text"}
            label={t("label_arrival_location")}
            required
          />
          <Input
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
            type={"text"}
            label={t("label_train_flight_number")}
            required
          />
          <Input
            value={numberOfPassengers}
            min={1}
            max={7}
            onChange={(e) => setNumberOfPassengers(e.target.value)}
            type={"number"}
            label={t("label_passengers")}
            required
          />
          <Input
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            type={"text"}
            label={t("label_vehicle_type")}
            required
          />
          <div className={`${styles.textArea} ${montserrat.className}`}>
            <span>{t("label_additional_details")}</span>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
          <div className={styles.buttonContainer}>
            <button
              className={`${styles.buttonSubmit} ${montserrat.className}`}
            >
              <div className={styles.overlay}></div>
              {loading ? t("button_loading") : t("button_send")}
            </button>
          </div>
          {error && <p className={montserrat.className}>{error}</p>}
        </form>
      </div>
    </div>
  );
}
