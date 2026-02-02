import "@/app/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { MobileMenuContextProvider } from "./contexts/MobileMenuContext";
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html>
      <NextIntlClientProvider>
        <MobileMenuContextProvider>
          <head>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
          `}
            </Script>
          </head>
          <body>{children}</body>
        </MobileMenuContextProvider>
      </NextIntlClientProvider>
    </html>
  );
}
