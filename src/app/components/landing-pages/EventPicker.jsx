"use client";

import { useEffect, useRef } from "react";
import { Link } from "@/i18n/nvavigation";
import styles from "./event-picker.module.css";

// Drop-down list leading to every event page; <details> keeps it usable without JavaScript.
export default function EventPicker({ label, items, current }) {
  const ref = useRef(null);

  useEffect(() => {
    const close = (event) => {
      const menu = ref.current;
      if (!menu?.open) return;
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        menu.querySelector("summary").focus();
      } else if (menu.contains(event.target)) return;
      menu.open = false;
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details ref={ref} className={styles.picker}>
      <summary>{label}</summary>
      <ul>
        {items.map(({ href, name }) => (
          <li key={href}>
            <Link href={href} aria-current={href === current ? "page" : undefined}>{name}</Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
