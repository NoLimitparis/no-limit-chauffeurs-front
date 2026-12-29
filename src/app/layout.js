import "@/app/styles/globals.css";
import "@/app/styles/arabic.css";
import { NextIntlClientProvider } from "next-intl";
import { MobileMenuContextProvider } from "./contexts/MobileMenuContext";
import { getLocale } from "next-intl/server";
import { getClientMessages } from "./lib/i18n/client-messages";
import { isRtl } from "@/i18n/routing";
import { GoogleAnalytics } from "@next/third-parties/google";
import { cookies } from "next/headers";
import Script from "next/script";

// <html lang>: Portuguese is written for Brazil, Chinese in simplified characters, /en-in/ in Indian English.
const HTML_LANG = { pt: "pt-BR", zh: "zh-Hans", "en-in": "en-IN", ja: "ja" };

// Proof of ownership for Yandex Webmaster and Google Search Console (Yann's accounts), on every page.
export const metadata = {
  verification: {
    google: "CxtU5j1xZIFLm-ttgPcE7TWLgA0P7ASsIIchBn2Pu0s",
    yandex: "b38910054477c393",
  },
};

export default async function RootLayout({ children }) {
  const locale = await getLocale();
  const cookieStore = await cookies();
  const consent = cookieStore.get("cookie-consent")?.value;

  return (
    <NextIntlClientProvider messages={await getClientMessages()}>
      <html lang={HTML_LANG[locale] ?? locale} dir={isRtl(locale) ? "rtl" : "ltr"}>
        <body>
          <MobileMenuContextProvider>
            {consent === "true" && (
              <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
            )}
            {children}
          </MobileMenuContextProvider>
          {/* Audience measurement: only once the visitor has accepted cookies, like Google Analytics. */}
          {consent === "true" && (
            <Script id="metricool-tracker" strategy="afterInteractive">
              {`
              (function() {
                var script = document.createElement("script");
                script.src = "https://tracker.metricool.com/resources/be.js";
                script.async = true;

                script.onload = function() {
                  if (typeof beTracker !== "undefined") {
                    beTracker.t({
                      hash: "b1c40d04e1af8c8072be1cbff22fa10a"
                    });
                  }
                };

                document.head.appendChild(script);
              })();
            `}
            </Script>
          )}
        </body>
      </html>
    </NextIntlClientProvider>
  );
}
