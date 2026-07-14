import Hero from "../components/hero/Hero";
import { getTranslations } from "next-intl/server";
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
import { breadCrumbHome } from "../lib/schemas/breadCrumbHome";
import { generateHomeSchema } from "../lib/schemas/homeSchema";
import ProfessionnalsServicesContainer from "../components/professionnals/ProfessionnalsServicesContainer";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("Home.metadata");
  const locale = await getLocale();

  return {
    title: t("metatitle"),
    description: t("metadescription"),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}`,
    },
  };
}

export default async function Home() {
  const schemaData = await generateHomeSchema();

  return (
    <>
      <JsonLd data={schemaData} />
      <JsonLd data={breadCrumbHome} />
      <main>
        <Hero />
        <Services />
        <AboutUs />
        <Safety />
        <CountryCards />
        <Why />
        <Fleet />
        <Arguments />
        <ProfessionnalsServicesContainer />
        <Contact />
      </main>
    </>
  );
}
