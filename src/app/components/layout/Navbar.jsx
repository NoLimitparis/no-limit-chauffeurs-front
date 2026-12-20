"use client";

import styles from "@/app/styles/navbar/navbar.module.css";
import Image from "next/image";
import { montserrat400 as montserrat, roboto300 as roboto } from "@/app/fonts";
import { Link } from "@/i18n/nvavigation";
import { useLocale, useTranslations } from "next-intl";
import { useMenu } from "@/app/contexts/MobileMenuContext";
import { useEffect, useState } from "react";
import { privateTours } from "@/app/lib/tours/navigation";
import DesktopServicesMenu from "./DesktopServicesMenu";
import LanguageSwitcher from "./LanguageSwitcher";
import { Suspense } from "react";
import { telegramHref, whatsappHref } from "@/app/lib/contact/whatsapp";

export default function Navbar() {
  const t = useTranslations("Home.Navbar");
  const locale = useLocale();
  const { open, setOpen } = useMenu();
  const [countries, setCountries] = useState([]);
  const [toursOpen, setToursOpen] = useState(false);

  useEffect(() => {
    const fetchCountries = async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${locale}`,
        {
          next: { revalidate: 3600 },
        },
      );

      const data = await res.json();
      setCountries(data.data);
    };

    fetchCountries();
  }, [locale]);

  return (
    <nav className={`${styles.navbar}`}>
      <div className={styles.logoMenuContainer}>
        <Link href={"/"}>
          <Image
            src={"/logo-conciergerie.svg"}
            width={120}
            height={53}
            alt={t("alt_logo")}
          />
        </Link>
        <ul className={montserrat.className}>
          <DesktopServicesMenu />
          <li className={styles.destinationsMenu}>
            {t("menu_item4")}
            <div className={styles.dropdownDestinations}>
              {countries.map((country) => {
                return (
                  <p key={country.id}>
                    <Link href={`/${country.slug}`}>{country.nom_pays}</Link>
                  </p>
                );
              })}
            </div>
          </li>
          <li
            className={`${styles.toursMenu} ${toursOpen ? styles.toursMenuOpen : ""}`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setToursOpen(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setToursOpen(false);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setToursOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && toursOpen) {
                setToursOpen(false);
                event.currentTarget.querySelector("button")?.focus();
              }
            }}
          >
            <button
              type="button"
              className={styles.toursTrigger}
              aria-expanded={toursOpen}
              aria-controls="desktop-tours-menu"
              onClick={(event) => setToursOpen((open) => event.detail === 0 ? !open : true)}
            >
              {t("menu_item3")}
            </button>
            <div id="desktop-tours-menu" className={styles.dropdownServices} hidden={!toursOpen}>
              {privateTours.map(({ href, labelKey }) => (
                <p key={href}>
                  <Link href={href} onClick={() => setToursOpen(false)}>{t(labelKey)}</Link>
                </p>
              ))}
            </div>
          </li>
          <li className={styles.servicesMenu}>
            {t("menu_item2")}
            <div className={styles.dropdownServices}>
              <p>
                <Link href={"/professionals/wedding-planners"}>
                  {t("Dropdown_professionals.item1")}
                </Link>
              </p>
              <p>
                <Link href={"/professionals/event-organizers"}>
                  {t("Dropdown_professionals.item2")}
                </Link>
              </p>
              <p>
                <Link href={"/professionals/travel-agencies"}>
                  {t("Dropdown_professionals.item3")}
                </Link>
              </p>
              <p>
                <Link href={"/professionals/conciergeries"}>
                  {t("Dropdown_professionals.item4")}
                </Link>
              </p>
            </div>
          </li>
        </ul>
      </div>
      <Image
        onClick={() => setOpen(!open)}
        className={styles.burgerIcon}
        src={!open ? "/navbar/burger-menu.svg" : "/navbar/cross.svg"}
        width={45}
        height={32}
        alt={t("alt_menu")}
      />
      <div className={styles.contactContainer}>
        <Suspense fallback={null}>
          <LanguageSwitcher />
        </Suspense>
        <div className={`${styles.buttonContact} ${roboto.className}`}>
          <div className={styles.overlay}></div>
          <Link href={"/contact"}>{t("contact_button")}</Link>
        </div>
        <Link href={whatsappHref(locale)} target="_blank">
          <Image
            src={"/navbar/whatsapp-green.svg"}
            width={45}
            height={45}
            alt={t("alt_whatsapp")}
          />
        </Link>
        {telegramHref(locale) && (
          <Link href={telegramHref(locale)} target="_blank">
            <Image src={"/navbar/telegram.svg"} width={45} height={45} alt={t("alt_telegram")} />
          </Link>
        )}
      </div>
    </nav>
  );
}
