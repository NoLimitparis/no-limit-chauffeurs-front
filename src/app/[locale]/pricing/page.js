import JsonLd from "@/app/components/JsonLd/JsonLd";
import { pricingJsonLd } from "@/app/lib/structured-data/pages/pricing";
import { getLocale, getTranslations } from "next-intl/server";
import PricingHero from "@/app/components/pricing/PricingHero";
import PricingMileage from "@/app/components/pricing/PricingMileage";
import PricingExplorer from "@/app/components/pricing/PricingExplorer";
import Services from "@/app/components/services/Services";
import PricingQuote from "@/app/components/pricing/PricingQuote";
import { getPricingCityBackgrounds } from "@/app/lib/pricing/city-backgrounds";

export const revalidate = 3600;

export async function generateMetadata() {
  const t = await getTranslations("PricingPage");
  const locale = await getLocale();

  return {
    title: t("metatitle"),
    description: t("metadescription"),
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/pricing`,
    },
  };
}

export default async function PricingPage() {
  const locale = await getLocale();
  const [jsonLd, backgrounds] = await Promise.all([
    pricingJsonLd(),
    getPricingCityBackgrounds(locale),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <main>
        <PricingHero />
        <PricingExplorer backgrounds={backgrounds} />
        <PricingMileage />
        <Services variant="pricing" />
        <PricingQuote />
      </main>
    </>
  );
}
