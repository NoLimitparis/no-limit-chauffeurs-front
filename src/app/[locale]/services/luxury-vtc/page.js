import Fleet from "@/app/components/fleet/Fleet";
import About from "@/app/components/services-page/About";
import Hero from "@/app/components/services-page/Hero";
import SafetyService from "@/app/components/services-page/SafetyService";
import SubHero from "@/app/components/services-page/SubHero";
import { getElements } from "@/app/lib/luxury-vtc/copywriting-luxury-vtc";
import { getTranslations } from "next-intl/server";
import styles from "@/app/styles/services-page/luxury-vtc.module.css";
import ComplementaryCard from "@/app/components/services-page/ComplementaryCard";

export default async function LuxuryVtcPage() {
  const t = await getTranslations("Services.LuxuryVtc");
  const elements = getElements(t);

  return (
    <main>
      <Hero
        title={elements.Hero.title}
        background={"/pages-services/luxury-vtc/hero-bg.svg"}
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
      <section className={styles.complementaryContainer}>
        <ComplementaryCard
          image={"/pages-services/luxury-vtc/limousine-with-chauffeur.svg"}
          width={255}
          height={173}
          alt={elements.Complementary.Limousine.alt}
          title={elements.Complementary.Limousine.title}
          paragraph={elements.Complementary.Limousine.paragraph}
          maxWidth={750}
        />
        <ComplementaryCard
          image={"/arguments/icon-complementary-services.svg"}
          width={161}
          height={173}
          alt={elements.Complementary.ComplementaryServices.alt}
          title={elements.Complementary.ComplementaryServices.title}
          paragraph={elements.Complementary.ComplementaryServices.paragraph}
          maxWidth={750}
        />
      </section>
    </main>
  );
}
