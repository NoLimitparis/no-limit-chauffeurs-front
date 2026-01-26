import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/hourly-chauffeur/copywriting-hourly-chauffeur-city";
import { getLocale, getTranslations } from "next-intl/server";

export default async function HourlyChauffeurCityPage({ params }) {
  const t = await getTranslations("Services.Hourly_Chauffeur");

  const locale = await getLocale();

  const p = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/cities?filters[slug][$eq]=${p.city}&locale=${locale}&populate=*`,
  );

  const data = await res.json();

  const city = data.data[0];

  if (!city) {
    notFound();
  }

  const elements = getElements(t, city);

  return (
    <main>
      <Hero
        title={elements.Hero.title}
        background={"/pages-services/hourly-chauffeur/hero-bg.svg"}
      />
      <SubHero
        title={elements.SubHero.title1}
        paragraph={elements.SubHero.paragraph1}
        optionalParagraph={elements.SubHero.paragraph2}
        optionalTitle={elements.SubHero.title2}
        maxWidth={"750px"}
      />
      <About
        title={elements.About.title}
        paragraph={elements.About.paragraph}
      />
      <Fleet />
    </main>
  );
}
