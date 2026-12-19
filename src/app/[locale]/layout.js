import { ogLocale } from "@/app/lib/i18n/alternates";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import Navbar from "../components/layout/Navbar";
import MobileButton from "../components/layout/MobileButton";
import MobileMenu from "../components/layout/MobileMenu";
import Footer from "../components/footer/Footer";
import CookieBanner from "../components/cookie-banner/CookieBanner";
import JsonLd from "../components/JsonLd/JsonLd";
import { graph, organizationNodes } from "../lib/structured-data/builders";
import { url } from "../lib/structured-data/site";

// Default share tags (LinkedIn, WhatsApp, Facebook). Pages that set their own
// openGraph replace these; the others share their own <title> and description
// with this image, in the page's language.
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: "No Limit Chauffeur",
    openGraph: {
      siteName: "No Limit Chauffeur",
      type: "website",
      locale: ogLocale(locale),
      images: [url("/og/no-limit-chauffeur.jpg")],
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <header>
        <Navbar />
      </header>
      <MobileButton />
      <MobileMenu />
      <CookieBanner />
      <JsonLd data={graph(organizationNodes())} />
      {children}
      <Footer />
    </NextIntlClientProvider>
  );
}
