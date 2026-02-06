import "@/app/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { MobileMenuContextProvider } from "./contexts/MobileMenuContext";
import { getLocale } from "next-intl/server";
import CookieBanner from "./components/cookie-banner/CookieBanner";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getCookieConsentValue } from "react-cookie-consent";

export default async function RootLayout({ children }) {
  const locale = await getLocale();
  const consent = getCookieConsentValue();

  return (
    <NextIntlClientProvider>
      <html lang={locale}>
        <head></head>
        <body>
          <MobileMenuContextProvider>
            <CookieBanner />
            {consent === "true" && (
              <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
            )}
            {children}
          </MobileMenuContextProvider>
        </body>
      </html>
    </NextIntlClientProvider>
  );
}
