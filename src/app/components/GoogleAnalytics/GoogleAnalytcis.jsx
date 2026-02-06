"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { getCookieConsentValue } from "react-cookie-consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined" || !window.gtag) return;

    const consent = getCookieConsentValue();

    if (consent === "true") {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });

      window.gtag("config", GA_ID, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  return null;
}
