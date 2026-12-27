"use client";

import { montserrat400 as montserrat } from "@/app/fonts";
import styles from "@/app/styles/contactPage/phone-input.module.css";
import { useState, useEffect, useMemo, useRef, useId } from "react";
import {
  AsYouType,
  getCountries,
  getCountryCallingCode,
  getExampleNumber,
  isValidPhoneNumber,
} from "libphonenumber-js";
import examples from "libphonenumber-js/mobile/examples";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

// Country used when several share a calling code and the number
// is still too short to tell them apart (+1, +44, +7…).
const MAIN_COUNTRY = {
  1: "US",
  7: "RU",
  39: "IT",
  44: "GB",
  47: "NO",
  61: "AU",
  212: "MA",
  262: "RE",
  290: "SH",
  358: "FI",
  590: "GP",
  599: "CW",
};
const FALLBACK_COUNTRY = "FR";

// Country shown first for each language of the site: an Italian page
// opens on +39, a French page on +33… Add each new language here.
// English has none: it follows the browser (en-GB → +44, en-US → +1), else France.
const LOCALE_COUNTRY = {
  fr: "FR",
  it: "IT",
  es: "ES",
  pt: "BR", // Portuguese pages are written for Brazilian visitors.
  de: "DE",
  nl: "NL",
  ru: "RU", // +7: Russia and Kazakhstan, the largest Russian-speaking countries (Russian SEO report).
  zh: "CN", // +86 (Chinese SEO report, 21/12/2026).
  ko: "KR", // +82 (Korean SEO report, 21/12/2026).
  "en-in": "IN", // +91 (Indian SEO report, 20/12/2026).
  ja: "JP", // +81 (Japanese SEO report, 21/12/2026).
  tr: "TR", // +90; Azerbaijan (+994) comes second (Turkish SEO report, 21/12/2026).
  ar: "SA", // +966; the other Gulf countries come next and are chosen from the visitor's time zone (27/12/2026).
};

// Countries listed first in the phone list, in this order, for a language read
// in several countries. Russian: Russia and its Russian-speaking neighbours, where
// many visitors of /ru/ live (Yann, 21/12/2026). Add a language here when it is.
const FEATURED_COUNTRIES = {
  ru: ["RU", "KZ", "UZ", "AZ", "KG", "AM", "GE", "BY", "TJ", "MD", "TM"],
  // Turkish: Turkey and Azerbaijan, where Turkish is widely read (Turkish SEO report, 21/12/2026).
  tr: ["TR", "AZ"],
  // Arabic: the Gulf countries named by Yann (27/12/2026), then Oman.
  ar: ["SA", "AE", "QA", "KW", "BH", "OM"],
};

// Time zone → country, for the featured countries: a visitor of /ru/ in Almaty
// whose browser just says "ru" still gets +7 Kazakhstan, one in Tashkent +998.
const TIMEZONE_COUNTRY = {
  "Asia/Almaty": "KZ",
  "Asia/Qostanay": "KZ",
  "Asia/Aqtobe": "KZ",
  "Asia/Aqtau": "KZ",
  "Asia/Atyrau": "KZ",
  "Asia/Oral": "KZ",
  "Asia/Qyzylorda": "KZ",
  "Asia/Tashkent": "UZ",
  "Asia/Samarkand": "UZ",
  "Asia/Baku": "AZ",
  "Asia/Bishkek": "KG",
  "Asia/Yerevan": "AM",
  "Asia/Tbilisi": "GE",
  "Europe/Minsk": "BY",
  "Asia/Dushanbe": "TJ",
  "Europe/Chisinau": "MD",
  "Asia/Ashgabat": "TM",
  "Asia/Riyadh": "SA",
  "Asia/Dubai": "AE",
  "Asia/Qatar": "QA",
  "Asia/Kuwait": "KW",
  "Asia/Bahrain": "BH",
  "Asia/Muscat": "OM",
};

const timezoneCountry = (locale) => {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const code = TIMEZONE_COUNTRY[zone];
    return FEATURED_COUNTRIES[locale]?.includes(code) ? code : null;
  } catch {
    return null;
  }
};

// The country the phone field opens on.
// 1. The browser speaks the page's language with a region (it-CH, de-AT, pt-PT, nl-BE…): that region.
// 2. A language with featured countries: the visitor's time zone, if it is one of them (/ru/ in Baku → +994).
// 3. Otherwise the page's language decides (/it/ → Italy), whatever the browser's language.
// 4. English pages: the browser's region, else France.
const startCountry = (locale, browserLanguage) => {
  const [lang, region] = (browserLanguage ?? "").split("-");
  const browserRegion = region?.toUpperCase();
  const known = (code) => code && getCountries().includes(code);
  const sameLanguage = lang?.toLowerCase() === locale;
  if (LOCALE_COUNTRY[locale]) {
    if (sameLanguage && known(browserRegion)) return browserRegion;
    return timezoneCountry(locale) ?? LOCALE_COUNTRY[locale];
  }
  return known(browserRegion) ? browserRegion : FALLBACK_COUNTRY;
};

const flagUrl = (country) =>
  `https://flagcdn.com/w40/${country.toLowerCase()}.webp`;

// Keeps what a person can type in a phone number: digits, "+", spaces, dashes, dots, brackets.
// Arabic keyboards may type ٠١٢… or ۰۱۲…: turned into 012… first.
const clean = (value) =>
  value
    .replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660)
    .replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x6f0)
    .replace(/[^\d+\s().-]/g, "");

export default function PhoneInput({ label, phone, setPhone, dial, setDial }) {
  const t = useTranslations("ContactPage");
  const locale = useLocale();
  const inputId = useId();
  const listId = useId();

  // The page's language gives the first flag straight away, before the browser is read.
  const [country, setCountry] = useState(LOCALE_COUNTRY[locale] ?? FALLBACK_COUNTRY);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [touched, setTouched] = useState(false);

  const containerRef = useRef(null);
  const searchRef = useRef(null);
  const lastSentPhone = useRef("");

  const countryNames = useMemo(() => {
    try {
      return new Intl.DisplayNames([locale], { type: "region" });
    } catch {
      return null;
    }
  }, [locale]);

  const countries = useMemo(
    () =>
      getCountries()
        .map((code) => ({
          code,
          dial: "+" + getCountryCallingCode(code),
          name: countryNames?.of(code) ?? code,
        }))
        .sort((a, b) => {
          // Featured countries of the page's language first, in their order; then A to Z.
          const featured = FEATURED_COUNTRIES[locale] ?? [];
          const rank = (c) => (featured.includes(c.code) ? featured.indexOf(c.code) : featured.length);
          return rank(a) - rank(b) || a.name.localeCompare(b.name, locale);
        }),
    [countryNames, locale],
  );

  const selected =
    countries.find((c) => c.code === country) ??
    countries.find((c) => c.code === FALLBACK_COUNTRY);

  // First guess at the visitor's country: the page's language, refined by the browser's.
  useEffect(() => {
    const guess = startCountry(locale, navigator.language);
    setCountry(guess);
    setDial("+" + getCountryCallingCode(guess));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The form clears the phone after sending: clear what is shown too.
  useEffect(() => {
    if (phone !== lastSentPhone.current) {
      lastSentPhone.current = phone;
      setValue(phone);
      setTouched(false);
    }
  }, [phone]);

  const send = (national, callingCode) => {
    lastSentPhone.current = national;
    setPhone(national);
    setDial(callingCode);
  };

  const handleChange = (e) => {
    let raw = clean(e.target.value);
    if (raw.startsWith("00")) raw = "+" + raw.slice(2);

    if (raw.startsWith("+")) {
      // International number: the calling code tells the country.
      const typer = new AsYouType();
      const formatted = typer.input(raw);
      const callingCode = typer.getCallingCode();
      if (callingCode) {
        const national = typer.getNationalNumber() ?? "";
        const main = MAIN_COUNTRY[callingCode];
        // A number valid in the main country of its code goes there
        // (a UK mobile is also valid in Guernsey, a Rome number in the Vatican).
        // +1 is left to the library, which tells the US from Canada by area code.
        const preferMain =
          main && callingCode !== "1" && national && isValidPhoneNumber(national, main);
        const detected =
          (preferMain ? main : null) ??
          typer.getCountry() ??
          (getCountryCallingCode(country) === callingCode ? country : null) ??
          MAIN_COUNTRY[callingCode] ??
          getCountries().find((c) => getCountryCallingCode(c) === callingCode);
        if (detected) setCountry(detected);
        send(national, "+" + callingCode);
      } else {
        send("", dial);
      }
      setValue(raw.length < value.length ? raw : formatted);
      return;
    }

    // National number: formatted for the chosen country.
    const typer = new AsYouType(country);
    const formatted = typer.input(raw);
    send(typer.getNationalNumber() ?? raw.replace(/\D/g, ""), selected.dial);
    setValue(raw.length < value.length ? raw : formatted);
  };

  const pickCountry = (code) => {
    setCountry(code);
    setOpen(false);
    setSearch("");
    const callingCode = "+" + getCountryCallingCode(code);
    // Keep the digits already typed, without the old calling code.
    const national = value.startsWith("+") ? phone : value;
    const formatted = national ? new AsYouType(code).input(national) : "";
    setValue(formatted);
    send(national.replace(/\D/g, ""), callingCode);
  };

  // Close the list on a click outside or on Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (!containerRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    searchRef.current?.focus();
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const query = search.trim().toLowerCase().replace(/^\+/, "");
  const filtered = query
    ? countries.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.code.toLowerCase() === query ||
          c.dial.slice(1).startsWith(query),
      )
    : countries;

  const example = getExampleNumber(country, examples);
  const placeholder = example ? example.formatNational() : "";

  const fullNumber = phone ? `${dial}${phone}` : "";
  const isInvalid =
    touched && phone.length > 0 && !isValidPhoneNumber(fullNumber);

  return (
    <div
      ref={containerRef}
      className={`${styles.inputPhoneContainer} ${montserrat.className}`}
    >
      <label htmlFor={inputId}>{label && label}</label>
      <div className={styles.inputsContainer}>
        <button
          type="button"
          className={styles.dialCode}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={t("phone_select_country", {
            country: selected.name,
            dial: selected.dial,
          })}
          onClick={() => setOpen(!open)}
        >
          <Image
            src={flagUrl(selected.code)}
            width={24}
            height={16}
            alt=""
            unoptimized
          />
          <span dir="ltr">{selected.dial}</span>
          <Image
            src={"/contactPage/arrow_down_phone.svg"}
            width={11}
            height={9}
            alt=""
            className={open ? styles.arrowOpen : ""}
          />
        </button>
        <input
          id={inputId}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          onBlur={() => setTouched(true)}
          aria-invalid={isInvalid}
        />

        {open && (
          <div className={styles.selectorMenu}>
            <input
              ref={searchRef}
              type="search"
              className={styles.search}
              placeholder={t("phone_search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label={t("phone_search")}
            />
            <ul id={listId} role="listbox" className={styles.list}>
              {filtered.map((c) => (
                <li key={c.code} role="option" aria-selected={c.code === country}>
                  <button
                    type="button"
                    className={`${styles.selectorItem} ${
                      c.code === country ? styles.selectorItemActive : ""
                    }`}
                    onClick={() => pickCountry(c.code)}
                  >
                    <Image
                      src={flagUrl(c.code)}
                      width={24}
                      height={16}
                      alt=""
                      loading="lazy"
                      unoptimized
                    />
                    <span className={styles.countryName}>{c.name}</span>
                    <span className={styles.countryDial} dir="ltr">{c.dial}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className={styles.noResult}>{t("phone_no_result")}</li>
              )}
            </ul>
          </div>
        )}
      </div>
      {isInvalid && (
        <p className={styles.error} role="alert">
          {t("phone_invalid")}
        </p>
      )}
    </div>
  );
}
