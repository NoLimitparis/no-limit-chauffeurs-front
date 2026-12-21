import { alternatesFor } from "@/app/lib/i18n/alternates";
import Hero from "../components/hero/Hero";
import { getTranslations } from "next-intl/server";
import Partners from "../components/partners/Partners";
import Services from "../components/services/Services";
import { getLocale } from "next-intl/server";
import AboutUs from "../components/about/AboutUs";
import Safety from "../components/safety/Safety";
import CountryCards from "../components/safety/CountryCards";
import Why from "../components/why/Why";
import Fleet from "../components/fleet/Fleet";
import Arguments from "../components/arguments/Arguments";
import Contact from "../components/contact/Contact";
import JsonLd from "../components/JsonLd/JsonLd";
import { homeJsonLd } from "../lib/structured-data/pages/home";
import RegionWelcome from "../components/region-welcome/RegionWelcome";
import ProfessionnalsServicesContainer from "../components/professionnals/ProfessionnalsServicesContainer";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Home.metadata");
  const locale = await getLocale();

  return {
    title: t("metatitle"),
    description: t("metadescription"),
    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}`, locale),
    },
  };
}

export default async function Home() {
  const jsonLd = await homeJsonLd();

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero />
        <Partners />
        <Services />
        <AboutUs />
        <Safety />
        <CountryCards />
        <RegionWelcome />
        <Why />
        <Fleet />
        <Arguments />
        <ProfessionnalsServicesContainer />
        <Contact />
      </main>
    </>
  );
}
