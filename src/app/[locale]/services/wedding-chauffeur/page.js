import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Argument from "@/app/components/services-page/Argument";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/wedding-chauffeur/copywriting-wedding-chauffeur";
import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/wedding-chauffeur.module.css";

export default async function WeddingChauffeurPage() {
  const t = await getTranslations("Services.Wedding-chauffeur");

  const elements = getElements(t);

  return (
    <main>
      <Hero
        title={elements.Hero.title}
        background={"/pages-services/wedding-chauffeur/hero-bg.svg"}
      />
      <SubHero
        title={elements.subHero.title}
        paragraph={elements.subHero.paragraph}
      />
      <About
        title={elements.About.title}
        paragraph={elements.About.paragraph}
      />
      <SafetyService
        title={elements.Safety.title}
        paragraph={elements.Safety.paragraph}
      />
      <Fleet />
      <section className={styles.complementaryServicesContainer}>
        <ComplementaryCard
          image={"/pages-services/wedding-chauffeur/icon-wedding.svg"}
          width={137}
          height={126}
          alt={elements.Options.alt}
          title={elements.Options.title}
          paragraph={elements.Options.paragraph}
          maxWidth={"715px"}
        />
        <div className={styles.argumentsContainer}>
          <Argument
            title={elements.Options.BridalCar.title}
            paragraph={elements.Options.BridalCar.paragraph}
          />
          <Argument
            title={elements.Options.ShuttleService.title}
            paragraph={elements.Options.ShuttleService.paragraph}
          />
          <Argument
            title={elements.Options.PhotoShoot.title}
            paragraph={elements.Options.PhotoShoot.paragraph}
          />
        </div>
      </section>
    </main>
  );
}
