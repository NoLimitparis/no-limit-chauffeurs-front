import { ogLocale } from "@/app/lib/i18n/alternates";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getClientMessages } from "@/app/lib/i18n/client-messages";
import Navbar from "../components/layout/Navbar";
import MobileButton from "../components/layout/MobileButton";
import MobileMenu from "../components/layout/MobileMenu";
import Footer from "../components/footer/Footer";
import CookieBanner from "../components/cookie-banner/CookieBanner";
import JsonLd from "../components/JsonLd/JsonLd";
import { graph, organizationNodes } from "../lib/structured-data/builders";
import { url } from "../lib/structured-data/site";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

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

// Destinations for the navbar and the mobile menu. Fetched here on the server
// and cached for an hour, so a visitor's page view no longer calls Strapi
// from the browser (it used to cost two Strapi API requests per page view).
async function getMenuCountries(locale) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${strapiLocale(locale)}&fields[0]=nom_pays&fields[1]=slug`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const data = await res.json();
    return (data.data ?? []).map(({ id, nom_pays, slug }) => ({ id, nom_pays, slug }));
  } catch {
    return [];
  }
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getClientMessages();
  const countries = await getMenuCountries(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <header>
        <Navbar countries={countries} />
      </header>
      <MobileButton />
      <MobileMenu countries={countries} />
      <CookieBanner />
      <JsonLd data={graph(organizationNodes())} />
      {children}
      <Footer />
    </NextIntlClientProvider>
  );
}
