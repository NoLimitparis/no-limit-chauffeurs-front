import Hero from "@/app/components/b2b-pages/hero/Hero";
import { getTraduction } from "@/app/lib/b2b/wedding-chauffeur/copywriting-wedding-chauffeur";
import { getTranslations } from "next-intl/server";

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
    </main>
  );
}
