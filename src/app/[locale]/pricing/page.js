import { getLocale, getTranslations } from "next-intl/server";
import PricingHero from "@/app/components/pricing/PricingHero";
import PricingExplorer from "@/app/components/pricing/PricingExplorer";
import PricingServices from "@/app/components/pricing/PricingServices";
import PricingQuote from "@/app/components/pricing/PricingQuote";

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

export default function PricingPage() {
  return (
    <main>
      <PricingHero />
      <PricingExplorer />
      <PricingServices />
      <PricingQuote />
    </main>
  );
}
