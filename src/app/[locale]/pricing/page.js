import { alternatesFor } from "@/app/lib/i18n/alternates";
import JsonLd from "@/app/components/JsonLd/JsonLd";
import { pricingJsonLd } from "@/app/lib/structured-data/pages/pricing";
import { getLocale, getTranslations } from "next-intl/server";
import PricingHero from "@/app/components/pricing/PricingHero";
import PricingMileage from "@/app/components/pricing/PricingMileage";
import PricingExplorer from "@/app/components/pricing/PricingExplorer";
import Services from "@/app/components/services/Services";
import PricingQuote from "@/app/components/pricing/PricingQuote";
import { PricingCityProvider } from "@/app/contexts/PricingCityContext";
import { getCityHeroImages } from "@/app/lib/pricing/city-hero-images";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("PricingPage");
  const locale = await getLocale();

  return {
    title: t("metatitle"),
    description: t("metadescription"),
    alternates: {
      ...alternatesFor(`${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/pricing`, locale),
    },
  };
}

export default async function PricingPage() {
  const locale = await getLocale();
  const [jsonLd, heroImages] = await Promise.all([pricingJsonLd(), getCityHeroImages(locale)]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <PricingCityProvider heroImages={heroImages}>
          <PricingHero />
          <PricingExplorer />
        </PricingCityProvider>
        <PricingMileage />
        <Services variant="pricing" />
        <PricingQuote />
      </main>
    </>
  );
}
