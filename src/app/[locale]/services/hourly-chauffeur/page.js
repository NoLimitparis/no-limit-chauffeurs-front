import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/hourly-chauffeur/copywriting-hourly-chauffeur";
import { getTranslations } from "next-intl/server";

export default async function HourlyChauffeurPage() {
  const t = await getTranslations("Services.Hourly_Chauffeur");
  const elements = getElements(t);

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
