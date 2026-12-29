"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/styles/tripadvisor/tripadvisor-badge.module.css";

// Tripadvisor's size is fixed (about 390 to 460 x 49 px): shown smaller.
const MAX_SCALE = 0.7;

// Tripadvisor's script runs in a sandboxed, credentialless iframe: it cannot
// touch the page, nor read or leave cookies on our domain.
export default function TripadvisorWidget({ html, title, align, children }) {
  const box = useRef(null);
  const frame = useRef(null);
  const [size, setSize] = useState(null);
  const [room, setRoom] = useState(0);

  useEffect(() => {
    const onMessage = (event) => {
      if (event.source !== frame.current?.contentWindow) return;
      const { width, height } = event.data?.tripadvisor ?? {};
      if (width > 0 && height > 0) setSize({ width, height });
    };
    window.addEventListener("message", onMessage);
    // The iframe may have sent its size before this page was interactive.
    frame.current.contentWindow?.postMessage("tripadvisor-size", "*");
    const observer = new ResizeObserver(([entry]) =>
      setRoom(entry.contentRect.width),
    );
    observer.observe(box.current);
    return () => {
      window.removeEventListener("message", onMessage);
      observer.disconnect();
    };
  }, []);

  const ready = size !== null && room > 0;
  const scale = ready ? Math.min(MAX_SCALE, room / size.width) : 1;

  return (
    <div ref={box} className={`${styles.box} ${align === "start" ? styles.start : ""}`}>
      {!ready && children}
      <div
        className={ready ? styles.widget : styles.loading}
        style={
          ready
            ? { width: size.width * scale, height: size.height * scale }
            : undefined
        }
      >
        <iframe
          ref={frame}
          title={title}
          srcDoc={html}
          loading="lazy"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          credentialless
          tabIndex={ready ? undefined : -1}
          width={size?.width ?? 480}
          height={size?.height ?? 60}
          style={{ transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}
