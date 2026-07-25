import AboutUsPro from "@/app/components/b2b-pages/about-us-pro/AboutUsPro";
import About from "@/app/components/b2b-pages/about/About";
import Hero from "@/app/components/b2b-pages/hero/Hero";
import SafetyPro from "@/app/components/b2b-pages/safety/SafetyPro";
import Services from "@/app/components/b2b-pages/services/Services";
import Fleet from "@/app/components/fleet/Fleet";
import { getTraduction } from "@/app/lib/b2b/wedding-chauffeur/copywriting-wedding-chauffeur";
import { getTranslations } from "next-intl/server";

export const revalidate = 3600;

export default async function page() {
  const t = await getTranslations("B2B.Wedding");
  const traduction = getTraduction(t);

  return (
    <main>
      <Hero
        background={"/pages-b2b/wedding-chauffeur/hero-bg.png"}
        title={traduction.Hero.title}
        paragraph={traduction.Hero.paragraph}
        beforeCta={traduction.Hero.beforeCta}
        cta={traduction.Hero.cta}
      />
      <About
        background={"/pages-b2b/wedding-chauffeur/about-bg.png"}
        mainTitle={traduction.About.title1}
        mainParagraph={traduction.About.paragraph1}
        title2={traduction.About.title2}
        paragraph2={traduction.About.paragraph2}
        title3={traduction.About.title3}
        paragraph3={traduction.About.paragraph3}
      />
      <Services
        title1={traduction.Services.title1}
        paragraph1={traduction.Services.paragraph1}
        title2={traduction.Services.title2}
        paragraph2={traduction.Services.paragraph2}
      />
      <AboutUsPro
        title={traduction.AboutUs.title}
        paragraph={traduction.AboutUs.paragraph}
      />
      <SafetyPro
        title={traduction.Safety.title}
        paragraph={traduction.Safety.paragraph}
      />
      <Fleet />
    </main>
  );
}
