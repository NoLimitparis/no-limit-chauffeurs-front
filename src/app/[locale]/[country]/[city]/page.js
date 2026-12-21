import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { cityJsonLd } from "@/app/lib/structured-data/pages/places";
import AboutUs from "@/app/components/about/AboutUs";
import Arguments from "@/app/components/arguments/Arguments";
import Contact from "@/app/components/contact/Contact";
import Fleet from "@/app/components/fleet/Fleet";
import HeroCity from "@/app/components/hero/HeroCity";
import ProfessionnalsServicesContainer from "@/app/components/professionnals/ProfessionnalsServicesContainer";
import CityCards from "@/app/components/safety/CityCards";
import Safety from "@/app/components/safety/Safety";
import Services from "@/app/components/services/Services";
import Why from "@/app/components/why/Why";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";
import CityLocal from "@/app/components/city-local/CityLocal";
import { cityFaq } from "@/app/lib/city-local/fields";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { country, city } = await params;

  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?locale=${strapiLocale(locale)}&filters[country][slug][$eq]=${country}&filters[slug][$eq]=${city}&populate=*`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const finalData = data.data?.[0];

  return {
    title: finalData.meta_title,
    description: finalData.meta_description,

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${country}/${city}`, locale),
    },
  };
}

export default async function CityPage({ params }) {
  const { country, city } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?locale=${strapiLocale(locale)}&filters[country][slug][$eq]=${country}&filters[slug][$eq]=${city}&populate=*`,
    { next: { revalidate: 3600 } },
  );

  const data = await res.json();
  const finalData = data.data?.[0];

  if (!finalData) {
    notFound();
  }
  // The JSON-LD of city pages describes the English page: FAQ only in English.
  const jsonLd = cityJsonLd(finalData, locale === "en" ? cityFaq(finalData) : []);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <HeroCity finalData={finalData} />
        <Services variant={"city"} finalData={finalData} />
        <AboutUs variant={"city"} finalData={finalData} />
        <CityLocal city={finalData} />
        <Safety variant={"city"} finalData={finalData} />
        <CityCards params={params} />
        <Why variant={"city"} finalData={finalData} />
        <Fleet />
        <Arguments variant={"city"} finalData={finalData} />
        <ProfessionnalsServicesContainer
          finalData={finalData}
          variant={"city"}
        />
        <Contact variant={"city"} finalData={finalData} />
      </main>
    </>
  );
}
