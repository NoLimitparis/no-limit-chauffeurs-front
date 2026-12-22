"use client";

import { useId, useRef, useState } from "react";
import styles from "./trip-calculator.module.css";

// Address field with suggestions. onPlace receives the chosen place ({ label, lat, lon })
// or null as soon as the text is changed.
export default function PlaceInput({ label, placeholder, emptyText, onPlace, onError }) {
  const id = useId();
  const [text, setText] = useState("");
  const [places, setPlaces] = useState([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const timer = useRef(null);
  const request = useRef(0);

  const search = async (q) => {
    const current = ++request.current;
    try {
      const res = await fetch("/api/trip/places", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (current !== request.current) return;
      setPlaces(data.places);
      setActive(-1);
      setOpen(true);
    } catch {
      if (current === request.current) onError();
    }
  };

  // Closes the list and drops any search still on its way, which would open it again.
  const close = () => {
    clearTimeout(timer.current);
    request.current++;
    setOpen(false);
  };

  const change = (value) => {
    setText(value);
    onPlace(null);
    close();
    if (value.trim().length < 3) return;
    timer.current = setTimeout(() => search(value.trim()), 300);
  };

  const choose = (place) => {
    setText(place.label);
    close();
    onPlace(place);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") close();
    if (!open || !places.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((a) => (a + step + places.length) % places.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(places[Math.max(active, 0)]);
    }
  };

  return (
    <div className={styles.place}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={open && active >= 0 ? `${id}-${active}` : undefined}
        autoComplete="off"
        maxLength={150}
        placeholder={placeholder}
        value={text}
        onChange={(e) => change(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={close}
      />
      <ul id={`${id}-list`} role="listbox" aria-label={label} className={styles.suggestions} hidden={!open}>
        {places.map((place, i) => (
          <li
            key={place.label}
            id={`${id}-${i}`}
            role="option"
            aria-selected={i === active}
            className={i === active ? styles.active : undefined}
            // Before the field loses the focus, which closes the list.
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => choose(place)}
          >
            {place.label}
          </li>
        ))}
        {!places.length && <li className={styles.empty}>{emptyText}</li>}
      </ul>
    </div>
  );
}
