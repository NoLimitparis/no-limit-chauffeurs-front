import AboutUs from "@/app/components/about/AboutUs";
import Arguments from "@/app/components/arguments/Arguments";
import Contact from "@/app/components/contact/Contact";
import Fleet from "@/app/components/fleet/Fleet";
import HeroCountry from "@/app/components/hero/HeroCountry";
import ProfessionnalsServicesContainer from "@/app/components/professionnals/ProfessionnalsServicesContainer";
import Safety from "@/app/components/safety/Safety";
import Services from "@/app/components/services/Services";
import Why from "@/app/components/why/Why";
import { getLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { country, city } = await params;

  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?locale=${locale}&filters[country][slug][$eq]=${country}&filters[slug][$eq]=${city}&populate=*`
  );
  const data = await res.json();
  const finalData = data.data?.[0];

  return {
    title: finalData.meta_title,
    description: finalData.meta_description,

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${country}/${city}`,
    },
  };
}

export default async function CityPage({ params }) {
  const { country, city } = await params;
  const locale = await getLocale();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?locale=${locale}&filters[country][slug][$eq]=${country}&filters[slug][$eq]=${city}&populate=*`
  );

  const data = await res.json();
  const finalData = data.data?.[0];

  if (!finalData) {
    notFound();
  }

  return (
    <main>
      <HeroCountry variant={"city"} finalData={finalData} />
      <Services variant={"city"} finalData={finalData} />
      <AboutUs variant={"city"} finalData={finalData} />
      <Safety variant={"city"} finalData={finalData} />
      <Why variant={"city"} finalData={finalData} />
      <Fleet />
      <Arguments variant={"city"} finalData={finalData} />
      <ProfessionnalsServicesContainer />
      <Contact variant={"city"} finalData={finalData} />
    </main>
  );
}
