"use client";

import { Montserrat } from "next/font/google";
import styles from "@/app/styles/contactPage/phone-input.module.css";
import { useState, useEffect } from "react";
import { getCountries, getCountryCallingCode } from "libphonenumber-js";
import Image from "next/image";
import { useTranslations } from "next-intl";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

export default function PhoneInput({ label, phone, setPhone, dial, setDial }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("ContactPage");

  const countries = getCountries();

  const data = countries.map((country) => {
    return {
      country,
      dial: "+" + getCountryCallingCode(country),
      flag: `https://flagcdn.com/w40/${country.toLowerCase()}.webp`,
    };
  });

  const [selectedCountry, setSelectedCountry] = useState(
    data.find((country) => country.country === "US"),
  );

  useEffect(() => {
    setDial(selectedCountry.dial);
  }, []);

  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
    setDial(country.dial);
  };

  return (
    <div className={`${styles.inputPhoneContainer} ${montserrat.className}`}>
      <span>{label && label}</span>
      <div className={styles.inputsContainer}>
        <div onClick={() => setOpen(!open)} className={styles.dialCode}>
          <Image src={selectedCountry.flag} width={24} height={16} alt={""} />
          <p>{dial}</p>
          <Image
            src={"/contactPage/arrow_down_phone.svg"}
            width={11}
            height={9}
            alt={t("alt_icon_dropdown_phone")}
          />
          {open && (
            <div className={styles.selectorMenu}>
              {data.map((country, index) => {
                return (
                  <div key={index} className={styles.seletorItem}>
                    <Image
                      onClick={() => handleSelectCountry(country)}
                      src={`${country.flag}`}
                      width={24}
                      height={16}
                      alt={country.country}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <input
          type="text"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>
    </div>
  );
}
