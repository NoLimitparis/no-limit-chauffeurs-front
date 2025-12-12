import HeroContact from "@/app/components/hero/HeroContact";
import { getLocale } from "next-intl/server";

export const generateMetadata = async () => {
  const locale = await getLocale();

  return {
    title: "No Limit Chauffeurs | Request your personnalized quote",
    description: "Request your personnalized quote",
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${locale}/contact`,
    },
  };
};

export default function contactPage() {
  return (
    <main>
      <HeroContact />
    </main>
  );
}
