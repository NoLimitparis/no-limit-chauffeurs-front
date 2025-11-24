import Hero from "../components/hero/Hero";
import { getTranslations } from "next-intl/server";
import Services from "../components/services/Services";

export async function generateMetadata() {
  const t = await getTranslations("Home.metadata");

  return {
    title: t("metatitle"),
    description: t("metadescription"),
  };
}

export default async function Home() {
  return (
    <main>
      <Hero />
      <Services />
    </main>
  );
}
