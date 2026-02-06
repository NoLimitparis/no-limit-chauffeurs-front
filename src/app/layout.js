import "@/app/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { MobileMenuContextProvider } from "./contexts/MobileMenuContext";
import Script from "next/script";
import { getLocale } from "next-intl/server";
import GoogleAnalytics from "./components/GoogleAnalytics/GoogleAnalytcis";
import CookieBanner from "./components/cookie-banner/CookieBanner";

export default async function RootLayout({ children }) {
  const locale = await getLocale();

  return (
    <NextIntlClientProvider>
      <html lang={locale}>
        <head>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            strategy="afterInteractive"
          />

          <Script id="ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              
              gtag('consent', 'default', {
                analytics_storage: 'denied'
              });
              
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                page_path: window.location.pathname,
              });
            `}
          </Script>
        </head>
        <body>
          <MobileMenuContextProvider>
            <CookieBanner />
            <GoogleAnalytics />
            {children}
          </MobileMenuContextProvider>
        </body>
      </html>
    </NextIntlClientProvider>
  );
}
