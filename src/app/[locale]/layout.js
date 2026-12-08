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
