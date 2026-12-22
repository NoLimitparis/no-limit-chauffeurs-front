import { alternatesFor } from "@/app/lib/i18n/alternates";
import { seoValues } from "@/app/lib/pricing/seo";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { wineTourJsonLd } from "@/app/lib/structured-data/pages/wine-tours";
import About from "@/app/components/vineyards-pages/about/About";
import Complementary from "@/app/components/b2b-pages/complementary/Complementary";
import Hero from "@/app/components/b2b-pages/hero/Hero";
import SafetyVineyards from "@/app/components/vineyards-pages/safety/SafetyVineyards";
import Fleet from "@/app/components/fleet/Fleet";
import { getTraduction } from "@/app/lib/vineyards/champagne/copywriting-champagne";
import { getLocale, getTranslations } from "next-intl/server";
import TourPricing from "@/app/components/tours/TourPricing";

export const revalidate = 3600;

export const generateMetadata = async () => {
  const t = await getTranslations("Vineyards.Champagne");
  const seo = seoValues(await getLocale());
  const locale = await getLocale();

  return {
    title: t("metadata.title", seo),
    description: t("metadata.description", seo),

    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/wine-tours/champagne`, locale),
    },
  };
};

export default async function ChampagnePage() {
  const t = await getTranslations("Vineyards.Champagne");
  const traduction = getTraduction(t);
  const jsonLd = await wineTourJsonLd("champagne");

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <Hero
          background={"/vineyards/champagne/hero-bg.webp"}
          title={traduction.Hero.title}
          paragraph={traduction.Hero.paragraph}
          beforeCta={traduction.Hero.beforeCta}
          cta={traduction.Hero.cta}
        />

        <About
          background={"/vineyards/champagne/about-bg.webp"}
          mainTitle={traduction.About.title1}
          mainParagraph={traduction.About.paragraph1}
          title2={traduction.About.title2}
          paragraph2={traduction.About.paragraph2}
          title3={traduction.About.title3}
          paragraph3={traduction.About.paragraph3}
          title4={traduction.About.title4}
          paragraph4={traduction.About.paragraph4}
        />

        <SafetyVineyards
          firstTitle={traduction.Safety.firstTitle}
          firstParagraph={traduction.Safety.firstParagraph}
          secondTitle={traduction.Safety.secondTitle}
          secondParagraph={traduction.Safety.secondParagraph}
          thirdTitle={traduction.Safety.thirdTitle}
          thirdParagraph={traduction.Safety.thirdParagraph}
        />

        <TourPricing slug="champagne" />


        <Fleet />

        <Complementary
          title1={traduction.Complementary.title1}
          paragraph1={traduction.Complementary.paragraph1}
          image1={"/vineyards/icon-wine-limo.svg"}
          width1={301}
          height1={150}
          alt1={traduction.Complementary.alt1}
          title2={traduction.Complementary.title2}
          paragraph2={traduction.Complementary.paragraph2}
          image2={"/vineyards/booking-icon.svg"}
          width2={213}
          height2={150}
          alt2={traduction.Complementary.alt2}
          link={"/contact"}
          button={traduction.Complementary.cta}
        />
      </main>
    </>
  );
}
