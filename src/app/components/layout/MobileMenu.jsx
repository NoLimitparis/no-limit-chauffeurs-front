"use client";

import { useMenu } from "@/app/contexts/MobileMenuContext";
import { useLocale, useTranslations } from "next-intl";
import styles from "@/app/styles/navbar/mobile-menu.module.css";
import { useEffect, useState, useId } from "react";
import { Link } from "@/i18n/nvavigation";
import { montserrat400 as montserrat } from "@/app/fonts";
import { privateTours } from "@/app/lib/tours/navigation";
import { getServicesNavigation } from "@/app/lib/airports/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import { Suspense } from "react";

function Chevron({ open }) {
  return (
    <svg
      className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
      width="14"
      height="9"
      viewBox="0 0 14 9"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 1.5l6 6 6-6" stroke="#fff" strokeWidth="1.6" />
    </svg>
  );
}

function Dropdown({ id, label, items, openId, setOpenId, onNavigate, nested = false }) {
  const panelId = useId();
  const isOpen = openId === id;
  const [openChildId, setOpenChildId] = useState(null);
  const [wasExpanded, setWasExpanded] = useState(isOpen);
  if (wasExpanded !== isOpen) {
    setWasExpanded(isOpen);
    if (!isOpen) setOpenChildId(null);
  }

  return (
    <div className={styles.group}>
      <button
        type="button"
        className={`${styles.groupButton} ${nested ? styles.nestedButton : ""}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setOpenId(isOpen ? null : id)}
      >
        {label}
        <Chevron open={isOpen} />
      </button>
      <ul
        id={panelId}
        className={`${styles.subMenu} ${isOpen ? styles.subMenuOpen : ""}`}
        hidden={!isOpen}
      >
        {items.map((item) => (
          <li key={item.id ?? item.href} className={item.items ? styles.nestedItem : undefined}>
            {item.items ? (
              <Dropdown
                id={item.id}
                label={item.label}
                items={item.items}
                openId={openChildId}
                setOpenId={setOpenChildId}
                onNavigate={onNavigate}
                nested
              />
            ) : (
              <Link href={item.href} onClick={onNavigate}>{item.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MobileMenu() {
  const t = useTranslations("Home.Navbar");
  const locale = useLocale();
  const airportT = useTranslations("Airports");
  const { open, setOpen } = useMenu();
  const [openId, setOpenId] = useState(null);
  const [countries, setCountries] = useState([]);
  const [wasOpen, setWasOpen] = useState(open);

  // Fold every dropdown when the menu closes.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (!open) setOpenId(null);
  }

  useEffect(() => {
    if (open) {
      document.body.style.height = "100svh";
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.height = "auto";
      document.body.style.overflow = "visible";
    }
  }, [open]);

  // Same list of destinations as the desktop navbar.
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${locale}`,
        );
        const data = await res.json();
        setCountries(data.data ?? []);
      } catch {
        setCountries([]);
      }
    };

    fetchCountries();
  }, [locale]);

  const close = () => setOpen(false);

  const services = getServicesNavigation(t, airportT);

  const destinations = countries.map((country) => ({
    href: `/${country.slug}`,
    label: country.nom_pays,
  }));

  const tours = privateTours.map(({ href, labelKey }) => ({ href, label: t(labelKey) }));

  const professionals = [
    { href: "/professionals/wedding-planners", label: t("Dropdown_professionals.item1") },
    { href: "/professionals/event-organizers", label: t("Dropdown_professionals.item2") },
    { href: "/professionals/travel-agencies", label: t("Dropdown_professionals.item3") },
    { href: "/professionals/conciergeries", label: t("Dropdown_professionals.item4") },
  ];

  return (
    <div
      className={styles.mobileMenu}
      style={!open ? { display: "none" } : { display: "flex" }}
    >
      <nav
        className={`${styles.menu} ${montserrat.className}`}
        aria-label={t("mobile_menu_label")}
      >
        <Dropdown
          id="services"
          label={t("menu_item1")}
          items={services}
          openId={openId}
          setOpenId={setOpenId}
          onNavigate={close}
        />
        <Dropdown
          id="destinations"
          label={t("menu_item4")}
          items={destinations}
          openId={openId}
          setOpenId={setOpenId}
          onNavigate={close}
        />
        <Dropdown
          id="tours"
          label={t("menu_item3")}
          items={tours}
          openId={openId}
          setOpenId={setOpenId}
          onNavigate={close}
        />
        <Dropdown
          id="professionals"
          label={t("menu_item2")}
          items={professionals}
          openId={openId}
          setOpenId={setOpenId}
          onNavigate={close}
        />
        <Suspense fallback={null}>
          <LanguageSwitcher variant="mobile" onNavigate={close} />
        </Suspense>
      </nav>
    </div>
  );
}
