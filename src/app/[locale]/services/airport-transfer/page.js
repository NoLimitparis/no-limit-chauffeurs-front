import Hero from "@/app/components/services-page/Hero";
import SubHero from "@/app/components/services-page/SubHero";
import { getTranslations } from "next-intl/server";

export default async function AirportTransferPage() {
  const t = await getTranslations("Services.Airport-transfer");

  return (
    <main>
      <Hero title={t("Hero.title_service")} />
      <SubHero title={t("Hero.title_paragraph")} t={t} />
    </main>
  );
}
