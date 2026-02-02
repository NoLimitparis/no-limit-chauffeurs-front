import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import Navbar from "../components/layout/Navbar";
import MobileButton from "../components/layout/MobileButton";
import MobileMenu from "../components/layout/MobileMenu";
import Footer from "../components/footer/Footer";
import CookieBanner from "../components/cookie-banner/CookieBanner";
import Script from "next/script";
import GoogleAnalytics from "../components/GoogleAnalytics/GoogleAnalytcis";

export const metadata = {
  title: "No Limit Chauffeurs",
};

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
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
      <header>
        <Navbar />
      </header>
      <MobileButton />
      <MobileMenu />
      {children}
      <CookieBanner />
      <GoogleAnalytics />
      <Footer />
    </NextIntlClientProvider>
  );
}
