"use client";

import { useEffect } from "react";
import { getCookieConsentValue } from "react-cookie-consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function GoogleAnalytics() {
  useEffect(() => {
    if (typeof window === "undefined" || !window.gtag) return;

    window.gtag("consent", "default", {
      analytics_storage: "denied",
    });

    const consent = getCookieConsentValue();

    if (consent === "true") {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });

      window.gtag("js", new Date());
      window.gtag("config", GA_ID, {
        anonymize_ip: true,
        send_page_view: false,
      });

      window.gtag("event", "page_view", {
        page_path: window.location.pathname,
      });
    }
  }, []);

  return null;
}
