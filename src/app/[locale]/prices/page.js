import HeroPrices from "@/app/components/prices/HeroPrices";
import PricesCards from "@/app/components/prices/PricesCards";
import { getLocale } from "next-intl/server";

export const generateMetadata = async () => {
  const locale = await getLocale();

  return {
    title: "Prices",
    description: "prices",

    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/prices`,
    },
  };
};

export default function PricesPage() {
  return (
    <section>
      <HeroPrices />
      <PricesCards />
    </section>
  );
}
