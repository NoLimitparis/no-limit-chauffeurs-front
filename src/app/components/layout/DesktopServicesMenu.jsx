"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/nvavigation";
import { getServicesNavigation } from "@/app/lib/airports/navigation";
import styles from "@/app/styles/navbar/navbar.module.css";

function Chevron() {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true" data-arrow="forward">
      <path d="M1 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function MenuBranch({ item, depth, path, setPath, close }) {
  const panelId = useId();
  const isOpen = path?.[depth] === item.id;
  const openBranch = () => setPath((current) =>
    current?.[depth] === item.id ? current : [...(current ?? []).slice(0, depth), item.id]
  );
  const closeBranch = () => setPath((current) => current?.slice(0, depth) ?? []);

  return (
    <div
      className={styles.servicesBranch}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") openBranch();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.stopPropagation();
          closeBranch();
          event.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        type="button"
        className={styles.servicesBranchButton}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={(event) => {
          if (isOpen && (event.detail === 0 || event.nativeEvent.pointerType === "touch")) {
            closeBranch();
          } else {
            openBranch();
          }
        }}
      >
        {item.label}
        <Chevron />
      </button>
      <div
        id={panelId}
        className={`${styles.dropdownServices} ${styles.servicesFlyout}`}
        hidden={!isOpen}
      >
        <MenuItems items={item.items} depth={depth + 1} path={path} setPath={setPath} close={close} />
      </div>
    </div>
  );
}

function MenuItems({ items, depth, path, setPath, close }) {
  return items.map((item) => item.items ? (
    <MenuBranch key={item.id} item={item} depth={depth} path={path} setPath={setPath} close={close} />
  ) : (
    <p
      key={item.href}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPath((current) => current?.slice(0, depth) ?? []);
      }}
    >
      <Link href={item.href} onClick={close}>{item.label}</Link>
    </p>
  ));
}

export default function DesktopServicesMenu() {
  const t = useTranslations("Home.Navbar");
  const airportT = useTranslations("Airports");
  const panelId = useId();
  // null closes the menu; an array identifies the currently expanded branches.
  const [path, setPath] = useState(null);
  const close = () => setPath(null);
  const isOpen = path !== null;

  return (
    <li
      className={styles.servicesNavigation}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPath((current) => current ?? []);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") close();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          close();
          event.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        type="button"
        className={styles.toursTrigger}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={(event) => setPath((current) =>
          current !== null && (event.detail === 0 || event.nativeEvent.pointerType === "touch") ? null : current ?? []
        )}
      >
        {t("menu_item1")}
      </button>
      <div
        id={panelId}
        className={`${styles.dropdownServices} ${styles.servicesPanel}`}
        hidden={!isOpen}
      >
        <MenuItems items={getServicesNavigation(t, airportT)} depth={0} path={path} setPath={setPath} close={close} />
      </div>
    </li>
  );
}
