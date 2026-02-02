"use client";

import { useEffect } from "react";
import { getCookieConsentValue } from "react-cookie-consent";

export default function GoogleAnalytics() {
  useEffect(() => {
    const consent = getCookieConsentValue();

    if (consent === "true" && typeof window !== "undefined") {
      window.gtag("js", new Date());
      window.gtag("config", process.env.NEXT_PUBLIC_GA_ID, {
        anonymize_ip: true,
      });
    }
  }, []);

  return null;
}
