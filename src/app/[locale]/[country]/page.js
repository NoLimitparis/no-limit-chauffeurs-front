import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { countryJsonLd } from "@/app/lib/structured-data/pages/places";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import HeroCountry from "@/app/components/hero/HeroCountry";
import Services from "@/app/components/services/Services";
import AboutUs from "@/app/components/about/AboutUs";
import Safety from "@/app/components/safety/Safety";
import Why from "@/app/components/why/Why";
import Fleet from "@/app/components/fleet/Fleet";
import Arguments from "@/app/components/arguments/Arguments";
import Contact from "@/app/components/contact/Contact";
import FranceHighlights from "@/app/components/landing-pages/FranceHighlights";
import CityCountryCards from "@/app/components/safety/CityCountryCards";
import { strapiLocale } from "@/app/lib/i18n/strapi-locale";

export const revalidate = 3600;

export const generateMetadata = async ({ params }) => {
  const { country } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${strapiLocale(locale)}&filters[slug][$eq]=${country}`,
    { next: { revalidate: 3600 } },
  );
  const data = await res.json();
  const finalData = data.data?.[0];

  return {
    title: finalData.meta_title,
    description: finalData.meta_description,

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/${country}`, locale),
    },
  };
};

export default async function CountryPage({ params }) {
  const { country } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/countries?locale=${strapiLocale(locale)}&filters[slug][$eq]=${country}&populate=*`,
    { next: { revalidate: 3600 } },
  );

  const data = await res.json();

  const finalData = data.data?.[0];

  if (!finalData) {
    notFound();
  }
  const jsonLd = countryJsonLd(finalData);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <HeroCountry variant={"country"} finalData={finalData} />
        <Services variant={"country"} finalData={finalData} />
        <AboutUs variant={"country"} finalData={finalData} />
        <Safety variant={"country"} finalData={finalData} />
        <CityCountryCards params={params} />
        {country === "france" && <FranceHighlights />}
        <Why variant={"country"} finalData={finalData} />
        <Fleet />
        <Arguments variant={"country"} finalData={finalData} />
        <Contact variant={"country"} finalData={finalData} />
      </main>
    </>
  );
}
