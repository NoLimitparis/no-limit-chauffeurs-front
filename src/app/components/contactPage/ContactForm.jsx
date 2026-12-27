"use client";

import styles from "@/app/styles/contactPage/contact-form.module.css";
import { useLocale, useTranslations } from "next-intl";
import { notoSerifDisplay700 as noto, montserrat400 as montserrat } from "@/app/fonts";
import Input from "./Input";
import DateInput from "./DateInput";
import { useEffect, useState } from "react";
import { usePopUp } from "@/app/contexts/FormPopUpContext";
import PhoneInput from "./PhoneInput";
import VehicleSelect from "./VehicleSelect";
import BookingSelect from "./BookingSelect";
import { startOfDay, format } from "date-fns";
import { Link } from "@/i18n/nvavigation";
import cgv from "@/app/lib/legal/cgv-version.json";
import { cgvDownloads } from "@/app/lib/legal/cgvDownloads";
import { hourlyQuote, matchBookingVehicle } from "@/app/lib/pricing/hourly";
import { readTrip, tripQuotes } from "@/app/lib/pricing/trip";
import { transferQuote, transferRoute } from "@/app/lib/pricing/transfer";
import { label, euroFor } from "@/app/lib/i18n/label";
import { tourPrices } from "@/app/lib/pricing/tours";
import { wineTours } from "@/app/lib/tours/destinations";

export default function ContactForm({ vehicles }) {
  const t = useTranslations("ContactPage");
  const td = useTranslations("PricingData");
  const tt = useTranslations("ToursOverview");
  const locale = useLocale();
  const [cgvFirst, cgvSecond] = cgvDownloads(locale);
  const { setIsOpenPopUp } = usePopUp();
  const serviceOptions = [
    { value: "Airport transfer", label: t("service_options.airport_transfer") },
    { value: "Hourly chauffeur service", label: t("service_options.hourly_chauffeur") },
    { value: "Private chauffeur", label: t("service_options.private_chauffeur") },
    { value: "Wedding chauffeur", label: t("service_options.wedding_chauffeur") },
  ];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dial, setDial] = useState("");
  const [mail, setMail] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [pickupTime, setPickupTime] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [trainNumber, setTrainNumber] = useState("");
  const [numberOfPassengers, setNumberOfPassengers] = useState(1);
  const [numberOfLuggage, setNumberOfLuggage] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  // The Sprinter seats up to 19 passengers, every other vehicle 7 at most.
  const maxPassengers = !vehicleType || /sprinter/i.test(vehicleType) ? 19 : 7;
  const validService = serviceOptions.some((option) => option.value === serviceType);
  // Airport and train-station transfers need the flight/train number and the destination;
  // hourly, private and wedding bookings do not.
  const isTransfer = serviceType === "Airport transfer";
  const [details, setDetails] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [quoteSummary, setQuoteSummary] = useState("");

  // Coming from the hourly price calculator (?service=hourly&city=Paris&vehicle=e-class&hours=10):
  // the request is filled in, the price is computed again from the price grid.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("service") === "tour") return prefillTour(params);
    if (params.get("service") === "trip") return prefillTrip();
    if (params.get("service") === "transfer") return prefillTransfer(params);
    if (params.get("service") !== "hourly") return;
    const quote = hourlyQuote(params.get("city"), params.get("vehicle"), params.get("hours"));
    if (!quote) return;
    const values = {
      city: label(td, "names", params.get("city")),
      vehicle: label(td, "names", quote.vehicle.name),
      hours: quote.hours,
      price: euroFor(locale)(quote.price),
      km: quote.includedKm,
    };
    // Short recap above the form; a polite message, ready to send, in "Additional details".
    const summary = t("prefill_hourly", values);
    setServiceType("Hourly chauffeur service");
    setVehicleType(matchBookingVehicle(vehicles, quote.vehicle.id));
    setDetails(t("prefill_message", values));
    setQuoteSummary(summary);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Coming from the trip price calculator (?service=trip): the addresses are read from the browser's
  // session storage and the price is computed again from the price grid.
  function prefillTrip() {
    const trip = readTrip();
    const quote = trip && tripQuotes(trip.from, trip.to, trip.km);
    const vehicle = quote?.vehicles.find((v) => v.id === trip.vehicle);
    if (!vehicle) return;
    const values = {
      from: trip.from.label,
      to: trip.to.label,
      vehicle: label(td, "names", vehicle.name),
      km: quote.km,
      price: euroFor(locale)(vehicle.price),
    };
    setServiceType("Private chauffeur");
    setPickupLocation(trip.from.label);
    setDestination(trip.to.label);
    setVehicleType(matchBookingVehicle(vehicles, vehicle.id));
    setDetails(t("prefill_trip_message", values));
    setQuoteSummary(t("prefill_trip", values));
  }

  // Coming from a price on a France tour page (?service=tour&tour=bordeaux&vehicle=e-class):
  // the price is read again from the tours price grid, the tour name is the translated card title.
  function prefillTour(params) {
    const slug = params.get("tour");
    const tour = tourPrices(slug);
    const choice = tour?.prices.find(({ vehicle }) => vehicle.id === params.get("vehicle"));
    if (!choice) return;
    const wine = wineTours.some((w) => w.slug === slug);
    const titleKey = `${wine ? "WineCards" : "DdayCards"}.${slug}.title`;
    const values = {
      kind: wine ? "wine" : "dday",
      tour: tt.has(titleKey) ? tt(titleKey) : tour.name,
      departure: label(td, "departure", tour.departure),
      vehicle: label(td, "names", choice.vehicle.name),
      price: euroFor(locale)(choice.price),
    };
    setServiceType("Private chauffeur");
    setVehicleType(matchBookingVehicle(vehicles, choice.vehicle.id));
    setDetails(t("prefill_tour_message", values));
    setQuoteSummary(t("prefill_tour", values));
  }

  // Coming from the calculator of an airport page (?service=transfer&airport=orly&direction=from&vehicle=e-class):
  // the price is read again from the price grid and the airport goes in the pickup or destination field.
  function prefillTransfer(params) {
    const quote = transferQuote(params.get("airport"), params.get("vehicle"), params.get("direction"));
    if (!quote) return;
    const { direction } = quote;
    const { id } = quote.airport;
    const airport = label(td, "names", quote.airport.name);
    const city = label(td, "names", quote.airport.city);
    const values = {
      id,
      airport,
      city,
      direction,
      route: transferRoute(direction, airport, city, locale),
      vehicle: label(td, "names", quote.vehicle.name),
      price: euroFor(locale)(quote.price),
    };
    const setAirportField = direction === "to" ? setDestination : setPickupLocation;
    setAirportField(t("prefill_airport", { id, airport }));
    setServiceType("Airport transfer");
    setVehicleType(matchBookingVehicle(vehicles, quote.vehicle.id));
    setDetails(t("prefill_transfer_message", values));
    setQuoteSummary(t("prefill_transfer", values));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    if (!accepted) {
      setError(t("Errors.required_cgv"));
      return;
    }
    if (!validService) {
      setError(t("Errors.required_service"));
      return;
    }
    if (!vehicles.includes(vehicleType)) {
      setError(t("Errors.required_vehicle"));
      return;
    }
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(pickupTime)) {
      setError(t("Errors.required_time"));
      return;
    }
    if (isTransfer && (!trainNumber.trim() || !destination.trim())) {
      setError(t("Errors.required_transfer"));
      return;
    }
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
          heure_prise_en_charge: pickupTime,
          lieu_arrivee: pickupLocation,
          lieu_destination: destination,
          numero_train_vol: trainNumber,
          nombre_passagers: Number(numberOfPassengers),
          nombre_bagages: numberOfLuggage === "" ? null : Number(numberOfLuggage),
          type_service: serviceType,
          modele_vehicule: vehicleType,
          details,
          // Language of the confirmation e-mail sent to the client.
          locale,
          cgvAccepted: accepted,
          cgvVersion: cgv.version,
          cgvSha256: cgv.sha256,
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
        setPickupTime("");
        setPickupLocation("");
        setDestination("");
        setTrainNumber("");
        setNumberOfPassengers(1);
        setNumberOfLuggage("");
        setServiceType("");
        setVehicleType("");
        setDetails("");
        setAccepted(false);
        setQuoteSummary("");
        setIsOpenPopUp(true);
      } catch (error) {
        console.error("Submit error:", error);
        setError(t("Errors.submit_failed"));
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={styles.contactFormContainer}>
      <div className={styles.contactForm}>
        <h1 className={noto.className}>
          <i>{t("title")}</i>
        </h1>
        {quoteSummary && (
          <p className={`${styles.quoteSummary} ${montserrat.className}`} role="status">
            <strong>{t("prefill_title")}</strong> {quoteSummary}
          </p>
        )}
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
          <BookingSelect
            id="booking-service"
            label={t("label_service_type")}
            placeholder={t("service_placeholder")}
            options={serviceOptions}
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            disabled={loading}
          />
          <DateInput
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date ? startOfDay(date) : null)}
            label={t("label_departure_date")}
          />
          <Input
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
            type={"time"}
            label={t("label_pickup_time")}
            required
          />
          <Input
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
            type={"text"}
            label={t("label_pickup_location")}
            required
          />
          <Input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            type={"text"}
            label={t(isTransfer ? "label_destination_required" : "label_destination")}
            required={isTransfer}
          />
          <Input
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
            type={"text"}
            label={t(isTransfer ? "label_train_flight_number_required" : "label_train_flight_number")}
            required={isTransfer}
          />
          <Input
            value={numberOfPassengers}
            min={1}
            max={maxPassengers}
            onChange={(e) => setNumberOfPassengers(e.target.value)}
            type={"number"}
            label={t("label_passengers")}
            required
          />
          <Input
            value={numberOfLuggage}
            min={0}
            max={30}
            onChange={(e) => setNumberOfLuggage(e.target.value)}
            type={"number"}
            label={t("label_luggage")}
          />
          <VehicleSelect
            vehicles={vehicles}
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            disabled={loading}
          />
          <div className={`${styles.textArea} ${montserrat.className}`}>
            <span>{t("label_additional_details")}</span>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
          <div className={`${styles.cgvConsent} ${montserrat.className}`}>
            <label className={styles.cgvLabel}>
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                required
                disabled={loading}
              />
              <span>{t("cgv.accept")}</span>
            </label>
            <div className={styles.cgvLinks}>
              <Link href="/general-terms-and-conditions-of-sale" target="_blank" rel="noopener noreferrer">
                {t("cgv.view")}
              </Link>
              <a className={styles.cgvDownload} href={`/legal/${cgvFirst}`} download>
                {t("cgv.download")}
              </a>
              <a className={styles.cgvDownload} href={`/legal/${cgvSecond}`} download>
                {t("cgv.download_original")}
              </a>
            </div>
          </div>
          <div className={styles.buttonContainer}>
            <button
              type="submit"
              disabled={!accepted || !validService || !vehicles.includes(vehicleType) || loading}
              className={`${styles.buttonSubmit} ${montserrat.className}`}
            >
              <div className={styles.overlay}></div>
              {loading ? t("button_loading") : t("button_send")}
            </button>
          </div>
          {error && <p role="alert" className={montserrat.className}>{error}</p>}
        </form>
      </div>
    </div>
  );
}
